import type { HttpContext } from '@adonisjs/core/http'
import RoomParticipant from '#models/room_participant'
import GameRoom from '#models/game_room'
import User from '#models/user'

export default class RoomsParticipantsController {
	async index({response}: HttpContext)
	{
		const participant = await RoomParticipant.all()

		return response.ok(participant)
	}

	async show({params, response}: HttpContext)
	{
		const participant = await RoomParticipant.find(params.id)
		if (!participant)
		{
			return response.notFound("participant not found")
		}
		return response.ok(participant)
	}

	async store({request, response}: HttpContext)
	{
		const data = await request.only(['roomId', 'userId', 'role'])
		const game_room = await GameRoom.find(data.roomId)
		const user = await User.find(data.userId)

		if (!game_room)
		{
			return response.notFound("participant not found")
		}
		if (!user)
		{
			return response.notFound("user not found")
		}
		const participant = await RoomParticipant.create(data)
	
		return response.created(participant)
	}
  
	async update({ params, request, response }: HttpContext)
	{
		const participant = await RoomParticipant.find(params.id)
		if (!participant)
		{
			return response.notFound("participant not found")
		}
  
		const data = await request.only(['roomId', 'userId', 'role'])
		const game_room = await GameRoom.find(data.roomId)
		const user = await User.find(data.userId)

		if (!game_room)
		{
			return response.notFound("game room not found")
		}
		if (!user)
		{
			return response.notFound("user not found")
		}
		participant.merge(data)
		await participant.save()
  
		return response.ok(participant)
	}

	async destroy({params, response}: HttpContext)
	{
		const participant = await RoomParticipant.find(params.id)

		if (!participant)
		{
			return response.notFound("room participant not found")
		}
		await participant.delete()

		return response.ok("room participant destroy")
	}
}