
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

import GameRoom from '#models/game_room'
import RoomParticipant from '#models/room_participant'
import BlackjackRounds from '#models/blackjack_round'
import BlackjackHands from '#models/blackjack_hand'
import Wallet from '#models/wallet'
import Transaction from '#models/transaction'

import { drawCard } from '#services/blackjack/drawCard'
import { resolveIfReady } from '#services/blackjack/resolveIfReady'

import {betValidator} from '#validators/bet'
import { handValue } from '#services/blackjack/handValue'

async function isInRoom(roomId: number, userId: number)
{
	const participant = await RoomParticipant.query()
		.where('roomId', roomId)
		.where('userId', userId)
		.first()

	return participant !== null
}

function roundQuery()
{
	return BlackjackRounds.query().preload('hands', (hands) =>
	{
		hands
			.orderBy('handNumber', 'asc')
			.preload('user', (user) => user.select('id', 'username'))
	})
}

export default class BlackjackRoundsController
{
	async current({ auth, params, response }: HttpContext)
	{
		const user = auth.user!

		if (!(await isInRoom(Number(params.id), user.id)))
		{
			return response.forbidden({ message: 'You are not in this room' })
		}

		const round = await roundQuery()
			.where('roomId', params.id)
			.orderBy('id', 'desc')
			.first()

		if (!round)
		{
			return response.notFound({ message: 'No round found' })
		}

		return response.ok(round)
	}

	async show({ auth, params, response }: HttpContext)
	{
		const user = auth.user!

		const round = await roundQuery()
			.where('id', params.id)
			.first()

		if (!round)
		{
			return response.notFound({ message: 'Round not found' })
		}

		if (!(await isInRoom(round.roomId, user.id)))
		{
			return response.forbidden({ message: 'You are not in this room' })
		}

		return response.ok(round)
	}

	async index({ auth, params, response }: HttpContext)
	{
		const user = auth.user!

		if (!(await isInRoom(Number(params.id), user.id)))
		{
			return response.forbidden({ message: 'You are not in this room' })
		}

		const rounds = await roundQuery()
			.where('roomId', params.id)
			.where('status', 'finished')
			.orderBy('id', 'desc')
			.limit(20)

		return response.ok(rounds)
	}

	async start({auth, params, response, request}: HttpContext)
	{
		const user = auth.user!
		const {bet} = await request.validateUsing(betValidator)

		const result = await db.transaction(async (trx) =>
		{
			const room = await GameRoom.query({ client: trx})
				.where('id', params.id)
				.forUpdate()
				.first()

			if (!room)
				return {error: 'room_not_found' as const}

			const participant = await RoomParticipant.query({ client: trx })
				.where('roomId', room.id)
				.where('userId', user.id)	
				.first()

			if (!participant)
				return { error: 'participant_not_in_room' as const }

			if (room.status == 'in_progress')
				return {error: 'room is in progress' as const}
			if (room.status == 'finished')
				return {error: 'room is finished' as const}

			const wallet = await Wallet.query({client: trx})
				.where('userId', user.id)
				.forUpdate()
				.firstOrFail()

			if (Number(wallet.balance) < Number(bet))
			{
				return {error: 'You do not have enough in your wallet' as const}
			}

			wallet.balance = Number(wallet.balance) - Number(bet)
			await wallet.useTransaction(trx).save()

			const dealer_cards = [drawCard()]
			const player_cards = [drawCard(), drawCard()]

			await Transaction.create(
				{walletId: wallet.id, amount: -bet, type: 'bet'},
				{client: trx})
	
			const round = await BlackjackRounds.create({
				roomId: room.id,
				dealerCards: dealer_cards,
				status: 'in_progress',},
				{client: trx})

			const hand = await BlackjackHands.create({
				roundId: round.id,
				userId: user.id,
				walletId: wallet.id,
				cards: player_cards,
				handNumber: 1,
				betAmount: bet,
				status: 'playing'},
				{client: trx})

			room.status = 'in_progress'

			if (handValue(player_cards) == 21)
			{
				hand.status = 'blackjack'
				await hand.useTransaction(trx).save()
			}

			await room.useTransaction(trx).save()

			const isFinished = await resolveIfReady(round, trx)

			return {
				hand,
				isFinished,
				dealerCards: round.dealerCards,
			}
		})

		if ('error' in result)
		{
			if (result.error === 'room_not_found')
			{
				return response.notFound({ message: 'Room not found' })
			}

			if (result.error === 'participant_not_in_room')
			{
				return response.notFound({ message: 'Participant not found' })
			}

			if (result.error === 'room is in progress')
			{
				return response.notFound({ message: 'room is in progress' })
			}

			if (result.error === 'room is finished')
			{
				return response.notFound({ message: 'romm is finished' })
			}

			if (result.error === 'You do not have enough in your wallet')
			{
				return response.notFound({ message: 'You do not have enough in your wallet' })
			}
		}
		// const errors =
		// {
		// 	room_not_found: { status: 404, message: 'room not found' },
		// 	not_in_room: { status: 403, message: 'you are not in this room' },
		// 	round_in_progress: { status: 409, message: 'a round is already in progress' },
		// 	insufficient_funds: { status: 400, message: 'not enough money' },
		// }

		// if ('error' in result)
		// {
		// 	const e = errors[result.error]
		// 	return response.status(e.status).send({ message: e.message })
		// }

		return response.created(result)
	}
}
