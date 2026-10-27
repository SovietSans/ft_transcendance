import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import GameRoom from '#models/game_room'
import RoomParticipant from '#models/room_participant'

export default class GameRoomsController
{
	async index({ response }: HttpContext) 
	{
		const rooms = await GameRoom.query() // visibility fals a re mettre
			.where('status', 'waiting')
			.withCount('participants', (q) => {
			q.as('playersCount')
		})

		const list = rooms.map((room) =>
		({
			id: room.id,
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
			visibility: data.visibility
		})

		await RoomParticipant.create({
			roomId: room.id,
			userId: user.id,
			role: 'host'
		})

		return response.created(room)
	}

	// async update({ params, request, response }: HttpContext)
	// {
	// 	const room = await GameRoom.find(params.id)
	// 	if (!room)
	// 	{
	// 		return response.notFound("game room not found")
	// 	}
	
	// 	const data = request.only(['hostId'])
	// 	const user = await User.find(data.hostId)

	// 	if (!user)
	// 	{
	// 		return response.notFound("user not found")
	// 	}
	// 	room.merge(data)
	// 	await room.save()
  
	// 	return response.ok(room)
	// }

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

		const result = await RoomParticipant.query()
			.where('roomId', room.id)
			.count('* as total')

		const playersCount = Number(result[0].$extras.total)

		if (playersCount >= room.maxPlayers)
		{ 
        	return response.conflict("Room is full")
        }

		const participant = await RoomParticipant.create(
		{
			roomId: room.id,
			userId: user.id,
		})

		console.log('Participant ajouté :', participant.toJSON())
		return response.ok({message: 'you joined the game', participant})
	}

	async leave({ auth, params, response }: HttpContext)
	{
		const user = auth.user!

		await db.transaction(async (trx) =>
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
		})

		return response.noContent()
	}

	// async join({auth, response, request}: HttpContext)
	// {
	// 	const user = auth.user!


	// }
}