import type { HttpContext } from '@adonisjs/core/http'
import RoomInvite from '#models/room_invite'
import GameRoom from '#models/game_room'
import User from '#models/user'
import Notification from '#models/notification'

export default class RoomInvitesController {
	async index({response}: HttpContext)
	{
		const invite = await RoomInvite.all()

		return response.ok(invite)
	}

	async show({params, response}: HttpContext)
	{
		const invite = await RoomInvite.find(params.id)
		if (!invite)
		{
			return response.notFound("game room not found")
		}
		return response.ok(invite)
	}

	async store({request, response}: HttpContext)
	{
		const data = await request.only(['roomId', 'fromUserId', 'toUserId'])
		const game_room = await GameRoom.find(data.roomId)
		const from_user = await User.find(data.fromUserId)
		const to_user = await User.find(data.toUserId)

		if (!game_room)
		{
			return response.notFound("game room not found")
		}
		if (!from_user || !to_user)
		{
			return response.notFound("users not found")
		}
		const invite = await RoomInvite.create(data)
		await Notification.create( {'receiverId': to_user.id,
									'senderId': from_user.id,
									'type': 'invite_request',
									'message': ''} )
	
		return response.created(invite)
	}
  
	async update({ params, request, response }: HttpContext)
	{
		const invite = await RoomInvite.find(params.id)
		if (!invite)
		{
			return response.notFound("room invite not found")
		}
  
		const data = await request.only(['roomId', 'fromUserId', 'toUserId'])
		const game_room = await GameRoom.find(data.roomId)
		const from_user = await User.find(data.fromUserId)
		const to_user = await User.find(data.toUserId)

		if (!game_room)
		{
			return response.notFound("game room not found")
		}
		if (!from_user || !to_user)
		{
			return response.notFound("users not found")
		}
		invite.merge(data)
		await invite.save()
  
		return response.ok(invite)
	}

	async destroy({params, response}: HttpContext)
	{
		const invite = await RoomInvite.find(params.id)

		if (!invite)
		{
			return response.notFound("room invite not found")
		}
		await invite.delete()

		return response.ok("room invite destroy")
	}

	async me({ auth, response }: HttpContext)
	{
		const user = auth.user!
		const invite = await RoomInvite.query()
									   .where('toUserId', user.id)
									   .where('status', 'pending')
		
		return response.ok(invite)
	}
}