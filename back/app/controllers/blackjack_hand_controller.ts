
import type { HttpContext } from '@adonisjs/core/http'
import BlackjackHands from '#models/blackjack_hand'

// import { drawCard } from '#services/blackjack/drawCard'
// import { createDecipheriv } from 'crypto'

export default class BlackjackHandsController
{
	async mine({ auth, response }: HttpContext)
	{
		const hands = await BlackjackHands.query()
			.where('userId', auth.user!.id)
			.preload('round')
			.orderBy('id', 'desc')
			.limit(20)

		return response.ok(hands)
	}

	async show({ auth, params, response }: HttpContext)
	{
		const hand = await BlackjackHands.query()
			.where('id', params.id)
			.where('userId', auth.user!.id)
			.preload('round')
			.preload('user', (user) => user.select('id', 'username'))
			.first()

		if (!hand)
		{
			return response.notFound({ message: 'Hand not found' })
		}

		return response.ok(hand)
	}

	// async hit({ auth, response, params}: HttpContext)
	// {
	// 	const user = auth.user!

	// 	recuperer les info de la partie du la room du joueur...

	// 	drawCard

	// 	// if (verifier que jai pas bust)

	// 	save nouvelle carte

	// }
}
