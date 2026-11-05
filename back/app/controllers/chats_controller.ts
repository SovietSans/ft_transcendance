import type { HttpContext } from '@adonisjs/core/http'
import Chat from '#models/chat'
import User from '#models/user'
import ChatUser from '#models/chat_user'
import hash from '@adonisjs/core/services/hash'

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
            const chat_user = await ChatUser.create({'userId': author.id, 'chatId': chat.id})

            chat.merge({'authorId': chat_user.id})
            await chat.save()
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
                chat.merge({ 'userLimit': data.userLimit, 'numUser': data.numUser, 'passwordHash': password})
            }
            else
            {
                chat.merge({ 'userLimit': data.userLimit, 'numUser': data.numUser})
            }
            await chat.save()
      
            return response.ok(Chat)
        }
    
        async destroy({params, response}: HttpContext)
        {
            const chat = await Chat.find(params.id)
    
            if (!chat)
            {
                return response.notFound("Chat not found")
            }
            await chat.delete()
    
            return response.ok("Chat destroy")
        }
}