import type { HttpContext } from '@adonisjs/core/http'
import redis from '@adonisjs/redis/services/main'
import Chat from '#models/chat'
import ChatUser from '#models/chat_user'
import Message from '#models/message'

export default class MessagesController {
    async index({ response }: HttpContext)
    {
        const messages = await Message.all()

        return response.ok(messages)
    }

    async show({ params, response }: HttpContext)
    {
        const message = await Message.find(params.id)
        if (!message)
        {
            return response.notFound("Message User not found")
        }
        return response.ok(message)
    }

    async store({ request, auth, response}: HttpContext) {
        const data = await request.only(['chatId', 'message'])
        const chat = await Chat.find(data.chatId)
        if (!chat)
        {
            return response.notFound("Chat not found")
        }

        const user = await ChatUser.query()
                                   .where('user_id', auth.user!.id)
                                   .where('chat_id', data.chatId)
                                   .first()
        if (!user)
        {
            return response.notFound("Chat User not found")
        }

        const message = await Message.create({
            chatUserId: user.id,
            chatId: chat.id,
            message: request.input('message'),
        })

        await redis.publish('events', JSON.stringify({
            room: `chat:${message.chatId}`,
            event: 'message:new',
            data: message.serialize(),
        }))

        return response.created(message)
    }
    
    async update({ params, request, response }: HttpContext)
    {
        const message = await Message.find(params.id)
        if (!message)
        {
            return response.notFound("Message not found")
        }
    
        const data = await request.only(['chatUserId', 'chatId', 'message'])
        const user = await ChatUser.find(data.chatUserId)
        const chat = await Chat.find(data.chatId)
        if (!user)
        {
            return response.notFound("User not found")
        }
        if (!chat)
        {
            return response.notFound("Chat not found")
        }
        message.merge(data)
        await message.save()
    
        return response.ok(message)
    }

    async destroy({ params, response }: HttpContext)
    {
        const message = await Message.find(params.id)

        if (!message)
        {
            return response.notFound("Message not found")
        }
        await message.delete()

        return response.ok("Message destroy")
    }
}