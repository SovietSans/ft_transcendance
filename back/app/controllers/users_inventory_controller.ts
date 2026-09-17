import type { HttpContext } from '@adonisjs/core/http'
import UserInventory from '#models/user_inventory'

export default class UsersInventoryController
{
	async index({request, response}: HttpContext)
	{
		const userId = request.qs().userId
		if (!userId)
		{
			return response.badRequest("invalid user id")
		}

		const inventory = await UserInventory.query().where('userId', userId)

		return response.ok(inventory)
	}
}