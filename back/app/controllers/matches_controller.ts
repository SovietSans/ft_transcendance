import type { HttpContext } from '@adonisjs/core/http'
import Match from '#models/match'
import User from '#models/user'
import GameRoom from '#models/game_room'

export default class MatchsController {
	async index({response}: HttpContext)
	{
		const match = await Match.all()

		return response.ok(match)
	}

	async show({params, response}: HttpContext)
	{
		const match = await Match.find(params.id)
		if (!match)
		{
			return response.notFound("match not found")
		}
		return response.ok(match)
	}

	async store({request, response}: HttpContext)
	{
		const data = await request.only(['roomId', 'player1Id', 'player2Id', 'scorePlayer1', 'scorePlayer2'])
		const player1 = await User.find(data.player1Id)
		const player2 = await User.find(data.player2Id)

		if (!player1 || !player2)
		{
			return response.notFound("players not found")
		}
		if (data.roomId !== null)
		{
			const room = await GameRoom.find(data.roomId)
			if (!room)
			{
				return response.notFound("game room not found")
			}
		}
		const match = await Match.create(data)
	
		return response.created(match)
	}
  
	async update({ params, request, response }: HttpContext)
	{
		const match = await Match.find(params.id)
		if (!match)
		{
			return response.notFound("match not found")
		}
  
		const data = await request.only(['roomId', 'player1Id', 'player2Id', 'scorePlayer1', 'scorePlayer2', 'winnerId'])
		const player1 = await User.find(data.player1Id)
		const player2 = await User.find(data.player2Id)

		if (!player1 || !player2)
		{
			return response.notFound("players not found")
		}
		if (data.roomId !== null)
		{
			const room = await GameRoom.find(data.roomId)
			if (!room)
			{
				return response.notFound("game room not found")
			}
		}
		if (data.winnerId !== data.player1Id && data.winnerId !== data.player2Id)
		{
			return response.notFound("invalid winner")
		}
		match.merge(data)
		await match.save()
  
		return response.ok(match)
	}

	async destroy({params, response}: HttpContext)
	{
		const match = await Match.find(params.id)

		if (!match)
		{
			return response.notFound("match not found")
		}
		await match.delete()

		return response.ok("match destroy")
	}
}