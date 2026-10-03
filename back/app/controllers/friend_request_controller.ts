import type { HttpContext } from '@adonisjs/core/http'
import Friend from '#models/friend'
export default class FriendRequestController {
    async store({ request, auth, response }: HttpContext) {
        const data = await request.only(['userId','friendId'])
        
    }
}