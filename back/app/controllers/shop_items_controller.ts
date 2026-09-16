// import type { HttpContext } from '@adonisjs/core/http'
// import db from '@adonisjs/lucid/services/db'
// import vine from '@vinejs/vine'
// import Item from "#models/shop_item"
// import Wallet from '#models/wallet'
// import Transaction from '#models/transaction'
// import UserInventory from '#models/user_inventory'

// const buyValidator = vine.compile(
//   vine.object({
//     userId: vine.number().positive(),
//   })
// )

export default class ShopItemsController
{
// 	async index({response}: HttpContext)
// 	{
// 		const item = await Item.all()

// 		return response.ok(item)
// 	}

// 	async show({params, response}: HttpContext)
// 	{
// 		const item = await Item.find(params.id)
// 		if (!item)
// 		{
// 			return response.notFound("item not found")
// 		}

// 		return response.ok(item)
// 	}

// 	async store({request, response}: HttpContext)
// 	{
// 		const data = await request.only(['name', 'price', 'type'])
// 		const item = await Item.create(data)

// 		return response.created(item)
// 	}

// 	async update({params, request, response}: HttpContext)
// 	{
// 		const item = await Item.find(params.id)
// 		if (!item)
// 		{
// 			return response.notFound("item not found")
// 		}

// 		const data = request.only(['name', 'price', 'type'])
// 		item.merge(data)
// 		await item.save()

// 		return response.ok(item)
// 	}

// 	async destroy({params, response}: HttpContext)
// 	{
// 		const item = await Item.find(params.id)
// 		if (!item)
// 		{
// 			return response.notFound("item not found")
// 		}

// 		await item.delete()
// 		return response.ok("item deleted")
// 	}

//   	async buy({ params, request, response }: HttpContext)
// 	{
// 		const { userId } = await request.validateUsing(buyValidator) // apres = auth.user
// 		const itemId = params.id

// 		const item = await Item.find(itemId)
// 		if (!item)
// 		{
// 		return response.notFound({ message: 'Item introuvable' })
// 		}

// 		try
// 		{
// 			const result = await db.transaction(async (trx) =>
// 			{
// 				const wallet = await Wallet.query({ client: trx })
// 				.where('userId', userId)
// 				.forUpdate()
// 				.firstOrFail()

// 				if (wallet.balance < item.price)
// 				{
// 					throw new Error('INSUFFICIENT_BALANCE')
// 				}

// 				wallet.balance -= item.price
// 				await wallet.useTransaction(trx).save()

// 				await Transaction.create(
// 				{ walletId: wallet.id, amount: -item.price, type: 'purchase' },
// 				{ client: trx }
// 				)

// 				const inventoryEntry = await UserInventory.create(
// 				{ userId, itemId: item.id },
// 				{ client: trx }
// 				)

// 				return inventoryEntry
// 			})

// 			return response.created(result)
// 		}
// 		catch (error)
// 		{
// 			if (error.message === 'INSUFFICIENT_BALANCE') 
// 			{
// 				return response.badRequest({ message: 'Solde insuffisant' })
// 			}
// 			return response.internalServerError({ message: 'Erreur lors de l\'achat' })
// 		}
// 	}
}