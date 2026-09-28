import type { HttpContext } from '@adonisjs/core/http'
import hash from '@adonisjs/core/services/hash'
import {userLoginValidator} from '#validators/session'
import User from '#models/user'

export default class SessionController
{
	async store({ request, auth, response }: HttpContext)
	{
		const data = await request.validateUsing(userLoginValidator)

		const user = await User.findBy('email', data.email)

		const dummyHash = await hash.make('dummy_password_for_timing_safety')

		const isValid = await hash.verify(user?.passwordHash ?? dummyHash, data.password)

		if (!user || !isValid)
		{
			return response.unauthorized({ message: 'invalid identifier' })
		}

		await auth.use('web').login(user)

		return response.ok({ message: 'Connected' })
	}

	async destroy({auth, response}: HttpContext)
	{
		await auth.use('web').logout()
		return response.redirect('/login')
	}
}