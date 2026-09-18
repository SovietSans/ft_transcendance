import type { HttpContext } from '@adonisjs/core/http'
import GameRoom from '#models/game_room'
import User from '#models/user'

export default class GameRoomsController {
	async index({response}: HttpContext)
	{
		const room = await GameRoom.all()

		return response.ok(room)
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

	async store({request, response}: HttpContext)
	{
		const data = await request.only(['hostId'])
		const user = await User.find(data.hostId)

		if (!user)
		{
			return response.notFound("user not found")
		}
		const room = await GameRoom.create(data)
	
		return response.created(room)
	}
  
	async update({ params, request, response }: HttpContext)
	{
		const room = await GameRoom.find(params.id)
		if (!room)
		{
			return response.notFound("game room not found")
		}
  
		const data = request.only(['hostId'])
		const user = await User.find(data.hostId)

		if (!user)
		{
			return response.notFound("user not found")
		}
		room.merge(data)
		await room.save()
  
		return response.ok(room)
	}

	async destroy({params, response}: HttpContext)
	{
		const room = await GameRoom.find(params.id)

		if (!room)
		{
			return response.notFound("game room not found")
		}
		await room.delete()

		return response.ok("game room destroy")
	}
}