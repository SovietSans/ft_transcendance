import type { HttpContext } from '@adonisjs/core/http'
import Notification from '#models/notification'
import User from '#models/user'
import Chat from '#models/chat'
import RealtimeService from '#services/realtime_service'

export default class NotificationsController {
	async index({response}: HttpContext)
	{
		const notification = await Notification.all()

		return response.ok(notification)
	}

	async show({params, response}: HttpContext)
	{
		const notification = await Notification.find(params.id)
		if (!notification)
		{
			return response.notFound("notification not found")
		}
		return response.ok(notification)
	}

	async store({request, response}: HttpContext)
	{
		const data = await request.only(['receiverId', 'senderId', 'message', 'type'])
		const receiver = await User.find(data.receiverId)
		const notif_chat = await Chat.first()

		if (!receiver)
		{
			return response.notFound("user receiver not found")
		}
		if (data.senderId)
		{
			const sender = await User.find(data.senderId)
			if (!sender)
			{
				return response.notFound("user sender not found")
			}
		}
		const notification = await Notification.create(data)
		if (notif_chat)
			RealtimeService.emit(`chat:${notif_chat.id}`, 'message:new', notification.serialize())
		
		return response.created(notification)
	}
  
	async update({ params, request, response }: HttpContext)
	{
		const notification = await Notification.find(params.id)
		if (!notification)
		{
			return response.notFound("notification not found")
		}
  
		const data = request.only(['receiverId', 'senderId', 'message', 'type'])
		const receiver = await User.find(data.receiverId)

		if (!receiver)
		{
			return response.notFound("user receiver not found")
		}
		if (data.senderId)
		{
			const sender = await User.find(data.senderId)
			if (!sender)
			{
				return response.notFound("user sender not found")
			}
		}

		notification.merge(data)
		await notification.save()
  
		return response.ok(notification)
	}

	async destroy({params, response}: HttpContext)
	{
		const notification = await Notification.find(params.id)

		if (!notification)
		{
			return response.notFound("notification not found")
		}
		await notification.delete()

		return response.ok("notification destroy")
	}

	async me({auth, response}: HttpContext)
	{
		const user = auth.user!
		const notifications = await Notification.query()
										.where('receiverId', user.id)
		
		return response.ok(notifications)
	}
}