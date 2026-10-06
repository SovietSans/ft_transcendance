import type { HttpContext } from '@adonisjs/core/http'
import Friend from '#models/friend'
import Notification from '#models/notification'

export default class FriendRequestController {
    async store({ request, response }: HttpContext) {
        const data = await request.only(['requestId', 'status'])
		const friend_request = await Friend.find(data.requestId)
        
		if (!friend_request)
		{
			response.notFound( {'message': 'friend request not found'} )
		}

		friend_request?.merge( {'status': data.status} )
		await friend_request?.save()
		const message: string = 'friend request ' + data.status
		await Notification.create( {'receiverId': friend_request?.userId,
									'senderId': friend_request?.friendId,
									'type': 'other',
									'message': message} )

		response.ok(data.status)
    }
}