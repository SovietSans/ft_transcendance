import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

import Wallet from '#models/wallet'
import BlackjackHands from '#models/blackjack_hand'
import GameRoom from '#models/game_room'
import RoomParticipant from '#models/room_participant'
import BlackjackRounds from '#models/blackjack_round'

import { drawCard } from '#services/blackjack/drawCard'
import { isBust } from '#services/blackjack/isBust'
import { resolveIfReady } from '#services/blackjack/resolveIfReady'
import { handValue } from '#services/blackjack/handValue'
import Transaction from '#models/transaction'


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
				.orderBy('handNumber', 'asc')
				.forUpdate()
				.first()

			if (!hand)
				return { error: 'you have finish playing with this hand' }

			hand.cards = [...(hand.cards ?? []), drawCard()]

			if (isBust(hand.cards))
				hand.status = 'bust'

			if (handValue(hand.cards) == 21)
				hand.status = 'stay'

			await hand.save()

			const isFinished = await resolveIfReady(round, trx)

			const hands = await BlackjackHands.query({ client: trx })
				.where('roundId', round.id)
				.where('userId', user.id)
				.orderBy('handNumber', 'asc')

			return {
				hands,
				playedIndex: hands.findIndex((h) => h.id === hand.id),
				activeIndex: hands.findIndex((h) => h.status === 'playing'),
				isFinished,
				dealerCards: isFinished ? round.dealerCards : null,
			}
		})

		if ('error' in result)
			return response.badRequest({ message: result.error })

		return response.ok(result)
	}

	async double({auth, response, params}: HttpContext)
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

			const wallet = await Wallet.query({client: trx})
				.where('userId', user.id)
				.forUpdate()
				.firstOrFail()

			const hand = await BlackjackHands.query({ client: trx })
				.where('roundId', round.id)
				.where('userId', user.id)
				.where('status', 'playing')
				.orderBy('handNumber', 'asc')
				.forUpdate()
				.first()

			if (!hand)
				return { error: 'you have finish playing with this hand' }

			if (wallet.balance < hand.betAmount)
				return { error: 'you have not money' }

			console.log('avant: ', hand.betAmount, wallet.balance)

			wallet.balance = Number(wallet.balance) - Number(hand.betAmount)
			hand.betAmount = Number(hand.betAmount) + Number(hand.betAmount)

			console.log('apres: ', hand.betAmount, wallet.balance)

			hand.cards = [...(hand.cards ?? []), drawCard()]

			if (isBust(hand.cards))
				hand.status = 'bust'
			else
				hand.status = 'stay'

			await wallet.useTransaction(trx).save()
			await hand.useTransaction(trx).save()

			const isFinished = await resolveIfReady(round, trx)

			const hands = await BlackjackHands.query({ client: trx })
								.where('roundId', round.id)
								.where('userId', user.id)
								.orderBy('handNumber', 'asc')

			const wallets = await Wallet.query({ client: trx })
								.where('userId', user.id)
								.firstOrFail()

			return {
				hands,
				playedIndex: hands.findIndex((h) => h.id === hand.id),
				activeIndex: hands.findIndex((h) => h.status === 'playing'),
				// allowed: allowedActions(hands, Number(wallets.balance)),
				balance: Number(wallets.balance),
				isFinished,
				dealerCards: isFinished ? round.dealerCards : null,
			}
		})
		return response.ok(result)
	}

	async split({ auth, response, params }: HttpContext)
	{
		const user = auth.user!

		const result = await db.transaction(async (trx) =>
		{
			const room = await GameRoom.query({ client: trx })
				.where('id', params.id)
				.forUpdate()
				.first()
			if (!room)
				return { error: 'room not found' as const }

			const participant = await RoomParticipant.query({ client: trx })
				.where('roomId', room.id)
				.where('userId', user.id)
				.first()
			if (!participant)
				return { error: 'participant not in room' as const }

			const round = await BlackjackRounds.query({ client: trx })
				.where('roomId', room.id)
				.where('status', 'in_progress')
				.first()
			if (!round)
				return { error: 'round not found' as const }

			const hands = await BlackjackHands.query({ client: trx })
				.where('roundId', round.id)
				.where('userId', user.id)
				.orderBy('handNumber', 'asc')
				.forUpdate()

			const hand = hands.find((h) => h.status === 'playing')
			if (!hand)
				return { error: 'no active hand' as const }

			const cards = hand.cards ?? []
			if (cards.length !== 2 || handValue([cards[0]]) !== handValue([cards[1]]))
				return { error: 'cannot split' as const }

			const wallet = await Wallet.query({ client: trx })
				.where('userId', user.id)
				.forUpdate()
				.firstOrFail()

			const bet = Number(hand.betAmount)
			if (Number(wallet.balance) < bet)
				return { error: 'insufficient funds' as const }

			wallet.balance = Number(wallet.balance) - bet
			await wallet.useTransaction(trx).save()

			await Transaction.create(
				{ walletId: wallet.id, amount: -bet, type: 'bet' },
				{ client: trx })

			hand.cards = [cards[0], drawCard()]
			await hand.useTransaction(trx).save()

			const second = await BlackjackHands.create(
			{
				roundId: round.id,
				userId: user.id,
				walletId: wallet.id,
				handNumber: hands.length + 1,
				betAmount: bet,
				cards: [cards[1], drawCard()],
				status: 'playing',
			},
			{ client: trx })

			if (handValue([cards[0]]) == 11)
			{
				hand.status = 'stay'
				second.status = 'stay'
			}
			
			const updatedHands = await BlackjackHands.query({ client: trx })
				.where('roundId', round.id)
				.where('userId', user.id)
				.orderBy('handNumber', 'asc')

			return {
				hands: updatedHands,
				activeIndex: updatedHands.findIndex((h) => h.status === 'playing'),
				balance: Number(wallet.balance),
			}
		})

		if ('error' in result)
			return response.badRequest({ message: result.error })

		return response.ok(result)
	}

	async stay({auth, response, params}: HttpContext)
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
				.orderBy('handNumber', 'asc')
				.forUpdate()
				.first()

			if (!hand)
				return { error: 'you have finish playing with this hand' }

			hand.status = 'stay'

			await hand.useTransaction(trx).save()

			const isFinished = await resolveIfReady(round, trx)

			const hands = await BlackjackHands.query({ client: trx })
				.where('roundId', round.id)
				.where('userId', user.id)
				.orderBy('handNumber', 'asc')

			const activeIndex = hands.findIndex((h) => h.status === 'playing')

			return {
				hands,
				playedIndex: hand.handNumber - 1,
				activeIndex,
				isFinished,
				dealerCards: isFinished ? round.dealerCards : null,
			}
		})
		return response.ok(result)
	}
}
