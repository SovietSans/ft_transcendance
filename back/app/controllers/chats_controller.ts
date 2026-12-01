import type { HttpContext } from '@adonisjs/core/http'
import Chat from '#models/chat'
import User from '#models/user'
import ChatUser from '#models/chat_user'
import hash from '@adonisjs/core/services/hash'
import RealtimeService from '#services/realtime_service'

export default class ChatsController {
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

  async store({request, response}: HttpContext)
  {
    const data = await request.only(['authorId', 'userLimit', 'password'])
    const author = await User.find(data.authorId)
    let password = ''

    if (!author)
    {
      return response.notFound("User Author not found")
    }
    if (data.password !== '')
    {
      password = await hash.make(data.password)
    }

    const chat = await Chat.create({'userLimit': data.userLimit, 'passwordHash': password})
    const chat_user = await ChatUser.create({'userId': author.id, 'chatId': chat.id, 'status': 'author'})

    chat.merge({'authorId': chat_user.id})
    await chat.save()

    await RealtimeService.join(author.id, `chat:${chat.id}`)
    return response.created(chat)
  }

  async update({ params, request, response }: HttpContext)
  {
    const chat = await Chat.find(params.id)
    if (!chat)
    {
      return response.notFound("Chat not found")
    }

    const data = await request.only(['userLimit', 'numUser', 'password'])
    let password = ''
    
    if (data.password !== '')
    {
      password = await hash.make(data.password)
      chat.merge({ 'userLimit': data.userLimit, 'numUser': data.numUser, 'passwordHash': password })
    }
    else
    {
      chat.merge({ 'userLimit': data.userLimit, 'numUser': data.numUser })
    }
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

    const chat_users = await ChatUser.query().where('chat_id', chat.id)
    for (let i = 0; chat_users && i < chat_users.length; i++)
    {
      await RealtimeService.leave(chat_users[i].id, `chat:${chat.id}`)
      await chat_users[i].delete()
    }
    await chat.delete()

    return response.ok("Chat destroy")
  }

  // async me({ auth, request, response }: HttpContext)
  // {
  //   const user = auth.user!
  //   const chat_users = await ChatUser.query()
  //                                    .where('userId', user.id)
  //   const data = await request.only(['chatUserId'])
  //   const chat = await Chat.query()
  //                          .where('chatUserId', data.chatUserId)
  //                          .first()
  //   if (!chat_users)
  //   {
  //     return response.notFound('chat user not found')
  //   }
  //   if (!chat)
  //   {
  //     return response.notFound('chat not found!')
  //   }
  //   return response.ok(chat)
  // }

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
    // console.log(`user id : ${user.id}`)
    const chat = await Chat.query()
      .whereIn('id', ChatUser.query().select('chat_id').where('user_id', user.id))
      .whereIn('id', ChatUser.query().select('chat_id').where('user_id', data.friendId))
      .where('num_user', 2)
      .first()

    if (!chat) {
      return response.notFound('chat not found')
    }
    // console.log(`chat {id: ${chat.id}, author: ${chat.authorId}, userLimit: ${chat.userLimit}}`)
    return response.ok(chat)
  }
}