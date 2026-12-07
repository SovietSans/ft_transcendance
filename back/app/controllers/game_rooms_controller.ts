import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import RealtimeService from '#services/realtime_service'

import GameRoom from '#models/game_room'
import RoomParticipant from '#models/room_participant'

export default class GameRoomsController
{
	async index({ response }: HttpContext) 
	{
		const rooms = await GameRoom.query()
			.where('status', 'waiting')
			.withCount('participants', (q) => {
			q.as('playersCount')
		})

		const list = rooms.map((room) =>
		({
			id: room.id,
			hostId: room.hostId,
			name: room.serverName,
			maxPlayers: room.maxPlayers,
			players: Number(room.$extras.playersCount),
		}))

		return response.ok(list)
	}

	async show({params, response}: HttpContext)
	{
		const room = await GameRoom.find(params.id)
		if (!room)
		{
			return response.notFound("game room not found")
		}
		return response.ok(room)
	}

	async store({auth, request, response}: HttpContext)
	{
		const user = auth.user!
		const data = request.only(['serverName', 'maxPlayers', 'visibility'])

		const room = await GameRoom.create
		({
			hostId: user.id,
			serverName: data.serverName,
			maxPlayers: data.maxPlayers,
			visibility: data.visibility,
		})

		await RoomParticipant.create({
			roomId: room.id,
			userId: user.id,
			role: 'host'
		})

		await RealtimeService.join(user.id, `blackjack:${room.id}`)

		return response.created(room)
	}

	async destroy({auth, params, response}: HttpContext)
	{
		const user = auth.user!
		const room = await GameRoom.find(params.id)

		if (!room || !user)
		{
			return response.notFound("game room not found")
		}
		if (user.id != room.hostId)
		{
			return response.unauthorized("you are not host")
		}
		await room.delete()

		return response.ok("game room destroy")
	}

	async join({auth, params, response}: HttpContext)
	{
		const user = auth.user!
		const room = await GameRoom.find(params.id)

		if (!room)
		{
			return response.notFound("room not found")
		}

		const alreadyJoined = await RoomParticipant.query()
			.where('roomId', room.id)
			.where('userId', user.id)
			.first()
		
		if (alreadyJoined)
		{
			return response.conflict("you already joined this room")
		}

		const participant = await RoomParticipant.create(
		{
			roomId: room.id,
			userId: user.id,
		})

		await RealtimeService.join(user.id, `blackjack:${room.id}`)

		await RealtimeService.emit(
			`blackjack:${room.id}`,
			'blackjack:updated',
			{
				action: 'participants_updated',
			})

		return response.ok({message: 'you joined the game', participant})
	}

	async leave({ auth, params, response }: HttpContext)
	{
		const user = auth.user!

		const result = await db.transaction(async (trx) =>
		{
			const room = await GameRoom.query({ client: trx })
				.where('id', params.id)
				.forUpdate()
				.firstOrFail()

			const me = await RoomParticipant.query({ client: trx })
				.where('roomId', room.id)
				.where('userId', user.id)
				.first()

			if (!me)
				return

			await me.delete()

			if (room.hostId !== user.id)
				return

			const next = await RoomParticipant.query({ client: trx })
				.where('roomId', room.id)
				.whereNot('role', 'spectator')
				.orderBy('id', 'asc')
				.first()

			if (!next)
			{
				await room.delete()
				return
			}

			room.hostId = next.userId
			next.role = 'host'
			await room.save()
			await next.save()

		    return room.id
		})

		if (result !== null)
		{
			await RealtimeService.emit(
				`blackjack:${result}`,
				'blackjack:updated',
				{
					action: 'participants_updated',
				})
		}

		return response.noContent()
	}

	async becomeGuest({ auth, params, response }: HttpContext)
	{
		const user = auth.user!

		const participant = await RoomParticipant.query()
			.where('roomId', params.id)
			.where('userId', user.id)
			.first()

		if (!participant)
		{
			return response.notFound({ message: 'Participant not found' })
		}

		const room = await GameRoom.find(params.id)

		if (!room)
		{
			return response.notFound({ message: 'room not found' })
		}

		if (participant.role !== 'spectator')
		{
			return response.badRequest({message: 'Only spectators can become guests',})
		}

		participant.role = 'guest'
		await participant.save()

		await RealtimeService.emit(
			`blackjack:${room.id}`,
			'blackjack:updated',
			{
				action: 'participants_updated',
			})

		return response.ok({participant})
	}

	async becomeSpectator({ auth, params, response }: HttpContext)
	{
		const user = auth.user!
		const roomId = Number(params.id)

		const result = await db.transaction(async (trx) =>
		{
			const room = await GameRoom.query({ client: trx })
				.where('id', roomId)
				.first()

			if (!room)
			{
				return { error: 'room not found' as const }
			}

			const participant = await RoomParticipant.query({ client: trx })
				.where('roomId', room.id)
				.where('userId', user.id)
				.first()

			if (!participant)
			{
				return { error: 'participant not found' as const }
			}

			if (participant.role == 'spectator')
			{
				return { error: 'invalid role' as const }
			}

			if (participant.role === 'host')
			{
				const next = await RoomParticipant.query({ client: trx })
					.where('roomId', room.id)
					.where('role', 'guest')
					.whereNot('userId', user.id)
					.orderBy('id', 'asc')
					.first()

				if (!next)
				{
					await RoomParticipant.query({ client: trx })
						.where('roomId', room.id)
						.delete()

					await room.useTransaction(trx).delete()

					return { deleted: true as const }
				}

				next.role = 'host'
				await next.useTransaction(trx).save()

				room.hostId = next.userId
				await room.useTransaction(trx).save()
			}

			participant.role = 'spectator'
			await participant.useTransaction(trx).save()

			return { participant, roomId: room.id, newHostId: room.hostId }
		})

		if (!result)
		{
			return response.notFound({ message: 'result if null' })
		}

		if ('error' in result)
		{
			if (result.error === 'room not found')
			{
				return response.notFound({ message: 'Room not found' })
			}

			if (result.error === 'participant not found')
			{
				return response.notFound({ message: 'Participant not found' })
			}

			return response.badRequest({message: 'Only the host or a guest can become a spectator',})
		}

		if ('deleted' in result)
		{
			return response.abort({message: 'Room deleted because no player could become host',})
		}

		await RealtimeService.emit(
			`blackjack:${result.roomId}`,
			'blackjack:updated',
			{
				action: 'participants_updated',
			})

		return response.ok
		({
			message: 'You are now a spectator',
			participant: result.participant,
			newHostId: result.newHostId,
		})
	}

	async me({ auth, params, response }: HttpContext)
	{
		const user = auth.user!
		const room = await GameRoom.find(params.id)

		if (!room)
		{
			return response.notFound({message: 'not found'})
		}

		await user.load('wallet')

		const participant = await RoomParticipant.query()
			.where('roomId', room.id)
			.where('userId', user.id)
			.first()

		if (!participant)
		{
			return response.notFound({message: 'user is not in game'})
		}

		return response.ok
		({
			roomId: room.id,
			user,
			participant,
		})
	}
}