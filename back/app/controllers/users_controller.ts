import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'
import {createUserValidator} from '#validators/user'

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

	async update({ params, request, response }: HttpContext)
	{
		const user = await User.find(params.id)
		if (!user)
		{
			return response.notFound("user not found")
		}

		const data = request.only(['username', 'email', 'avatarUrl'])
		user.merge(data)
		await user.save()

		return response.ok(user)
	}

	async destroy({params, response}: HttpContext)
	{
		const user = await User.query()
		.where('id', params.id)
		.preload('wallet')
		.first()

		if (!user)
		{
			return response.notFound("user not found")
		}

		const wallet = user.wallet

		if (wallet)
		{
			await wallet.delete()
		}

		await user.delete()
		return response.ok("user deleted")
	}

	async me({ auth, response }: HttpContext)
	{
		// const user = auth.user!
		// const username = await user.query().where('userId', user.id).first()
		
		return response.ok(auth.user)
	}
}