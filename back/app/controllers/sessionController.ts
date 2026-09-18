import type { HttpContext } from '@adonisjs/core/http'
import hash from '@adonisjs/core/services/hash'
import {userLoginValidator} from '#validators/session'
import User from '#models/user'

export default class SessionController
{
	async store({request, response}: HttpContext)
	{
		const data = await request.validateUsing(userLoginValidator)
		
		const user = await User.findBy('username', data.username)
		if (!user)
		{
			return response.unauthorized({message: 'identifiant invalide'})
		}
		const isValid = await hash.verify(user.passwordHash, data.password)
		if (isValid == false)
		{
			return response.unauthorized({message: 'identifiant invalide'})
		}
		return response.ok(isValid)
	}
}