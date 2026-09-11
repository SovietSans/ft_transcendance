import type { HttpContext } from '@adonisjs/core/http'
import Item from "#models/shop_item"

export default class ShopItemsController
{
	async index({response}: HttpContext)
	{
		const item = await Item.all()

		return response.ok(item)
	}

	async show({params, response}: HttpContext)
	{
		const item = await Item.find(params.id)
		if (!item)
		{
			return response.notFound("item not found")
		}

		return response.ok(item)
	}

	async store({request, response}: HttpContext)
	{
		const data = await request.only(['name', 'price', 'type'])
		const item = await Item.create(data)

		return response.created(item)
	}

	async update({params, request, response}: HttpContext)
	{
		const item = await Item.find(params.id)
		if (!item)
		{
			return response.notFound("item not found")
		}

		const data = request.only(['name', 'price', 'type'])
		item.merge(data)
		await item.save()

		return response.ok(item)
	}

	async destroy({params, response}: HttpContext)
	{
		const item = await Item.find(params.id)
		if (!item)
		{
			return response.notFound("item not found")
		}

		await item.delete()
		return response.ok("item destroy")
	}
}