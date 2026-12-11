import type { HttpContext } from '@adonisjs/core/http'
import RoomInvite from '#models/room_invite'
import Notification from '#models/notification'

export default class InviteRequestController {
	async store({ request, response }: HttpContext) {
		const data = await request.only(['requestId', 'status'])
		const invite_request = await RoomInvite.find(data.requestId)
		
		if (!invite_request)
		{
			return response.notFound( {'message': 'friend request not found'} )
		}

		if (invite_request?.status !== 'pending')
		{
			const message = 'request already ' + invite_request?.status 
			return response.notAcceptable( { 'message': message } )
		}
	
		invite_request?.merge( {'status': data.status} )
		await invite_request?.save()

    	const notif = await Notification.query().where('request_id', invite_request.id).first()
    	await notif?.delete()

		return response.ok(invite_request)
	}

}