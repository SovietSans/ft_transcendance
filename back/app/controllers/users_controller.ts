import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'
import crypto from 'node:crypto'

import {createUserValidator} from '#validators/creatUser'
import {changeUserValidator} from '#validators/changeUser'
import Chat from '#models/chat'
import ChatUser from '#models/chat_user'
import RealtimeService from '#services/realtime_service'


export default class UsersController
{
	async index({response}: HttpContext)
	{
		const user = await User.all()
		
		return response.ok(user)
	}
	
	async show({params, response}: HttpContext)
	{
		const user = await User.find(params.id)
		if (!user)
		{
			return response.notFound("user not found")
		}
		return response.ok(user)
	}

	async store({ request, auth, response }: HttpContext)
	{
		const data = await request.validateUsing(createUserValidator)
		const passwordHash = await hash.make(data.password)

		const user = await User.create({username: data.username, email: data.email, passwordHash})
		await user.related('wallet').create({balance: 100})
		await auth.use('web').login(user)

		const chat = await Chat.firstOrCreate({'numUser': 1})
		await ChatUser.create({'userId': user.id, 'chatId': chat.id, 'status': 'user'})
		await RealtimeService.join(user.id, `room:${chat.id}`)

		return response.created(user)
	}

	async update({ auth, request, response }: HttpContext)
	{
		const user = auth.user!
		const data = await request.validateUsing(changeUserValidator)

		const { password, oldPassword, ...rest } = data

		if (password)
		{
			if (!oldPassword)
			{
				return response.badRequest("old password required")
			}

			const isValid = await hash.verify(user.passwordHash, oldPassword)
			if (!isValid)
			{
				return response.unauthorized({ message: 'invalide password'})
			}
			user.passwordHash = await hash.make(password)
		}

		user.merge(rest)
		await user.save()
		return response.ok(user)
	}

	async destroy({auth, response}: HttpContext)
	{
		const user = auth.user!
		const chats = await Chat.query()
							              .whereIn('id', ChatUser.query().select('chat_id').where('user_id', user.id))
    
		await user.load('wallet')

		if (user.wallet)
		{
			await user.wallet.delete()
		}

		await auth.use('web').logout()

    for (let i = 0; chats && i < chats.length; i++)
    {
      RealtimeService.leave(user.id, `chat:${chats[i]}`)
    }
		await user.delete()
		return response.ok("user deleted")
	}

	async generateApiKey({auth, response}: HttpContext)
	{
		const user = auth.user!

		const prefix = crypto.randomBytes(8).toString('hex')
		const secret = crypto.randomBytes(24).toString('hex')
		const rawApiKey = `tr_sec_${prefix}.${secret}`

		user.apiKeyPrefix = prefix
		user.apiKeyHash = await hash.make(secret)
		await user.save()

		return response.ok({ apiKey: rawApiKey })
	}

	async me({ auth, response }: HttpContext)
	{
		return response.ok(auth.user)
	}

	async logout({response, auth}: HttpContext)
	{
		await auth.use('web').logout()
		return response.ok({message: 'Log out succes'})
	}
}