import type { HttpContext } from '@adonisjs/core/http'
import Wallet from '#models/wallet'

export default class WalletsController {
	async index({response}: HttpContext)
	{
		const wallet = await Wallet.all()

		return response.ok(wallet)
	}

	async show({params, response}: HttpContext)
	{
	  	const wallet = await Wallet.find(params.id)
		if (!wallet)
		{
	  		return response.notFound({messages: "not found"})
		}
		return response.ok(wallet)
	}

	async store({request, response}: HttpContext)
	{
	  	const data = request.only(['userId', 'balance'])
	 	const wallet = await Wallet.create(data)
	
	 	return response.ok(wallet)
	}

	async destroy({params, response}: HttpContext)
	{
		const wallet = await Wallet.find(params.id)

		if (!wallet)
		{
			return response.notFound({ message: 'not found' })
		}

		await wallet.delete()

		return response.ok({ message: 'deleted' })
	}
}