import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'
import {createUserValidator} from '#validators/creatUser'
import {changeUserValidator} from '#validators/changeUser'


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
		await user.load('wallet')

		if (user.wallet)
		{
			await user.wallet.delete()
		}

		await auth.use('web').logout()

		await user.delete()
		return response.ok("user deleted")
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