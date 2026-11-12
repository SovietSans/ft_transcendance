import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'


import BlackjackHands from '#models/blackjack_hand'
import GameRoom from '#models/game_room'
import RoomParticipant from '#models/room_participant'
import BlackjackRounds from '#models/blackjack_round'
// import blackjackHands from '#models/blackjack_hand'

import { drawCard } from '#services/blackjack/drawCard'
import { isBust } from '#services/blackjack/isBust'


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

	async hit({ auth, response, params }: HttpContext)
	{
		const user = auth.user!

		const result = await db.transaction(async (trx) =>
		{

		const room = await GameRoom.query({ client: trx })
			.where('id', params.id)
			.forUpdate()
			.first()

		if (!room)
			return { error: 'room_not_found' }

		const participant = await RoomParticipant.query({ client: trx })
			.where('roomId', room.id)
			.where('userId', user.id)
			.first()

		if (!participant)
			return { error: 'participant_not_in_room' }

		const round = await BlackjackRounds.query({ client: trx })
			.where('roomId', room.id)
			.where('status', 'in_progress')
			.first()

		if (!round)
			return { error: 'round_not_found' }

		const hand = await BlackjackHands.query({ client: trx })
			.where('roundId', round.id)
			.where('userId', user.id)
			.where('status', 'playing')
			.forUpdate()
			.first()

		if (!hand)
			return { error: 'no_playing_hand' }

		hand.cards = [...(hand.cards ?? []), drawCard()]

		if (isBust(hand.cards))
		{
			hand.status = 'bust'
		}

		await hand.save()

		return { hand }
	})

	if ('error' in result)
		return response.badRequest({ message: result.error })

	return response.ok(result)
	}
}
