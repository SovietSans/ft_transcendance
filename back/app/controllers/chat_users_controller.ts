import type { HttpContext } from '@adonisjs/core/http'
// import redis from '@adonisjs/redis/services/main'
import Chat from '#models/chat'
import User from '#models/user'
import ChatUser from '#models/chat_user'
import RealtimeService from '#services/realtime_service'
// import { messages } from '@vinejs/vine/defaults'
// import { onErrorCaptured } from 'vue'

export default class ChatUsersController {
  async index({response}: HttpContext)
  {
    const chat_user = await ChatUser.all()

    return response.ok(chat_user)
  }

  async show({params, response}: HttpContext)
  {
    const chat_user = await ChatUser.find(params.id)
    if (!chat_user)
    {
      return response.notFound("Chat User not found")
    }
    return response.ok(chat_user)
  }

  async store({request, auth, response}: HttpContext)
  {
    const data = await request.only(['chatId', 'status'])
    const user = auth.user!
    const chat = await Chat.find(data.chatId)
    if (!chat)
    {
      return response.notFound("Chat not found")
    }
    if (chat.userLimit && chat.numUser >= chat.userLimit)
    {
      return response.unauthorized("Chat User limit reached for this chat")
    }
    const chat_user = await ChatUser.create({'userId': user.id, 'chatId': data.chatId, 'status': data.status})
    chat.merge({'numUser': chat.numUser + 1})
    await chat.save()

    await RealtimeService.join(chat_user.id, `chat:${chat.id}`)
    
    return response.created(chat_user)
  }
  
  async update({ params, request, response }: HttpContext)
  {
    const chat_user = await ChatUser.find(params.id)
    if (!chat_user)
    {
      return response.notFound("Chat User not found")
    }
  
    const data = await request.only(['userId', 'chatId', 'status'])
    const user = await User.find(data.userId)
    const new_chat = await Chat.find(data.chatId)
    const old_chat = await Chat.find(chat_user.chatId)
    if (!user)
    {
      return response.notFound("User not found")
    }
    if (!new_chat || !old_chat)
    {
      return response.notFound("Chat not found")
    }
    if (new_chat != old_chat)
    {
      old_chat.merge({'numUser': old_chat.numUser - 1})
      await old_chat.save()

      await RealtimeService.leave(chat_user.id, `chat:${old_chat.id}`)

      new_chat.merge({'numUser': old_chat.numUser + 1})
      await new_chat.save()

      await RealtimeService.join(chat_user.id, `chat:${new_chat.id}`)

    }
    chat_user.merge(data)
    await chat_user.save()
  
    return response.ok(chat_user)
  }

  async destroy({params, response}: HttpContext)
  {
    const chat_user = await ChatUser.find(params.id)

    if (!chat_user)
    {
      return response.notFound("Chat User not found")
    }
    const chat = await Chat.find(chat_user.chatId)
    if (!chat)
    {
      return response.notFound("Chat not found")
    }
    chat.merge({'numUser': chat.numUser - 1})
    await chat.save()

    await RealtimeService.leave(chat_user.id, `chat:${chat.id}`)

    await chat_user.delete()

    return response.ok("Chat User destroy")
  }

  async me({ auth, request, response }: HttpContext)
  {
    const user = auth.user!
    const data = await request.only(['chatId'])
    const chat = await Chat.find(data.chatId)

    if (!chat)
    {
      return response.notFound("Chat not found")
    }
    const chat_user = await ChatUser.query()
                    .where('userId', user.id)
                    .where('chatId', chat.id)
                    .first()
    // redis.unsubscribe("user:add")
    return response.ok(chat_user)
  }
}