import type { HttpContext } from '@adonisjs/core/http'
import Friend from '#models/friend'
import Notification from '#models/notification'
import Chat from '#models/chat'
import ChatUser from '#models/chat_user'
import RealtimeService from '#services/realtime_service'

export default class FriendRequestController {
  async store({ request, response }: HttpContext) {
    const data = await request.only(['requestId', 'status'])
    const friend_request = await Friend.find(data.requestId)
        
    if (!friend_request)
    {
      return response.notFound( {'message': 'friend request not found'} )
    }

    if (friend_request?.status !== 'pending')
    {
      const message = 'request already ' + friend_request?.status 
      return response.notAcceptable( { 'message': message } )
    }
  
    friend_request?.merge( {'status': data.status} )
    await friend_request?.save()
    const message: string = 'friend request ' + data.status
    await Notification.create( {'receiverId': friend_request?.userId,
                  'senderId': friend_request?.friendId,
                  'type': 'other',
                  'message': message} )
    if (data.status === 'accepted')
    {
      // doubled Friend request
      await Friend.create( {'userId': friend_request?.friendId,
              'friendId': friend_request?.userId,
              'status': 'accepted'} )

      const chat = await Chat.create( {'userLimit': 2,
              'numUser': 2} )

      const chat_user = await ChatUser.create( {'userId': friend_request?.userId,
              'chatId': chat.id,
              'status': 'author'} )

      // 2nd chat user
      const chat_friend = await ChatUser.create( {'userId': friend_request?.friendId,
              'chatId': chat.id,
              'status': 'author'} )
      
      await RealtimeService.join(chat_user.id, `chat:${chat.id}`)
      await RealtimeService.join(chat_friend.id, `chat:${chat.id}`)
      
      chat.merge( {'authorId': chat_user.id} )
      await chat.save()
    }

    return response.ok(data.status)
  }

  async me({ auth, response }: HttpContext) {
    const user = auth.user!
    const friends = await Friend.query()
                  .where('friendId', user.id)
                  .where('status', 'pending')
    
    return response.ok(friends)
  }
}