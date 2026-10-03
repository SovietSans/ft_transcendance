import { userLoginValidator } from '#validators/session'
import type { HttpContext } from '@adonisjs/core/http'

export default class FriendRequestController {
    async store({ request, auth, response }: HttpContext) {
        const data = await request.validateUsing(userLoginValidator)
        
    }
}