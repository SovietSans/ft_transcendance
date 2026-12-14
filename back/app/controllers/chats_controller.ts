import type { HttpContext } from '@adonisjs/core/http'
import Chat from '#models/chat'
import ChatUser from '#models/chat_user'
import RealtimeService from '#services/realtime_service'

export default class ChatsController
{
	async index({response}: HttpContext)
	{
		const chat = await Chat.all()

		return response.ok(chat)
	}

	async show({params, response}: HttpContext)
	{
		const chat = await Chat.find(params.id)
		if (!chat)
		{
			return response.notFound("Chat not found")
		}
		return response.ok(chat)
	}

	async store({request, auth, response}: HttpContext)
	{
		const user = auth.user!
		const data = await request.only(['userLimit'])

		const chat = await Chat.create({'userLimit': data.userLimit, 'numUser': 1})
		const chat_user = await ChatUser.create({'userId': user.id, 'chatId': chat.id})

		await RealtimeService.join(chat_user.id, `chat:${chat.id}`)

		return response.created(chat)
	}

	async update({ params, request, response }: HttpContext)
	{
		const chat = await Chat.find(params.id)
		if (!chat)
		{
			return response.notFound("Chat not found")
		}

		const data = await request.only(['userLimit', 'numUser'])

		chat.merge({ 'userLimit': data.userLimit, 'numUser': data.numUser })

		await chat.save()

		return response.ok(chat)
	}

	async destroy({params, response}: HttpContext)
	{
		const chat = await Chat.find(params.id)

		if (!chat)
		{
			return response.notFound("Chat not found")
		}

		const chat_users = await ChatUser.query().where('chatId', chat.id)
		for (let i = 0; chat_users && i < chat_users.length; i++)
		{
			await RealtimeService.leave(chat_users[i].id, `chat:${chat.id}`)
			await chat_users[i].delete()
		}
		await chat.delete()

		return response.ok("Chat destroy")
	}

	async me({ auth, request, response }: HttpContext)
	{
		const user = auth.user!
		const data = await request.only(['friendId'])

		if (!data.friendId)
		{
			return response.badRequest("friend id can't be undifined")
		}
		if (data.friendId === user.id)
		{
			return response.badRequest("user id and friend id can't be the same")
		}

		const chat = await Chat.query()
			.whereIn('id', ChatUser.query().select('chatId').where('userId', user.id))
			.whereIn('id', ChatUser.query().select('chatId').where('userId', data.friendId))
			.where('num_user', 2)
			.first()

		if (!chat)
		{
			return response.notFound('chat not found')
		}
		return response.ok(chat)
	}
}