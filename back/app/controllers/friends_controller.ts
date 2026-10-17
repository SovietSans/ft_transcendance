import type { HttpContext } from '@adonisjs/core/http'
import Friend from '#models/friend'
import User from '#models/user'
import Notification from '#models/notification'
import { SearchFriendsValidator } from '#validators/friend'

export default class FriendsController {
	async index({response}: HttpContext)
	{
		const friend = await Friend.all()

		return response.ok(friend)
	}

	async show({params, response}: HttpContext)
	{
		const friend = await Friend.find(params.id)
		if (!friend)
		{
			return response.notFound("friend not found")
		}
		return response.ok(friend)
	}

	async store({auth, request, response}: HttpContext)
	{
		const friendId = request.only(['friendId'])
		const user = auth.user!
		const user_friend = await User.find(friendId)

		if (!user || !user_friend)
		{
			return response.notFound("users not found")
		}
		const friend_request = await Friend.query()
									.where('user_id', user.id)
									.where('friend_id', user_friend.id)
									.whereNot('status', 'refused')
									.first()
		if (friend_request)
		{
			return response.notFound("friend request already send")
		}

		const friend = await Friend.create(friendId)
		await Notification.create
		({
			'receiverId': user_friend.id,
			'senderId': user.id,
			'type': 'friend_request',
			'message': ''
		})
	
		return response.created(friend)
	}
	
	async update({ params, request, response }: HttpContext)
	{
		const friend = await Friend.find(params.id)
		if (!friend)
		{
			return response.notFound("friend not found")
		}
	
		const data = request.only(['userId', 'friendId'])
		const user = await User.find(data.userId)
		const user_friend = await User.find(data.friendId)

		if (!user || !user_friend)
		{
			return response.notFound("users not found")
		}
		friend.merge(data)
		await friend.save()
	
		return response.ok(friend)
	}

	async destroy({params, response}: HttpContext)
	{
		const friend = await Friend.find(params.id)

		if (!friend)
		{
			return response.notFound("friend not found")
		}
		await friend.delete()

		return response.ok("friend destroy")
	}
	
	async me({ auth, response }: HttpContext)
	{
		const user = auth.user!
		const friends = await Friend.query()
									.where('userId', user.id)
									.where('status', 'accepted')
		
		 	return response.ok(friends)
		}

	async search_friends({ auth, request, response }: HttpContext)
	{
		const { username } = await request.validateUsing(SearchFriendsValidator)
		const me = auth.user!

		const users = await User
			.query()
			.where('username', 'ilike', `%${username}%`)
			.whereNot('id', me.id)
			.select('id', 'username')

		return response.ok(users)
	}
}