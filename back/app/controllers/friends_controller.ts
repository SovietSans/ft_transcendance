import type { HttpContext } from '@adonisjs/core/http'
import Friend from '#models/friend'
import User from '#models/user'
import Notification from '#models/notification'
import { SearchFriendsValidator } from '#validators/friend'
import { addFriendValidator } from '#validators/addFriend'
import Chat from '#models/chat'
import ChatUser from '#models/chat_user'
import RealtimeService from '#services/realtime_service'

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

	async store({auth, request, response}: HttpContext)// il faudrai peut etre mettre sa dans une transaction pour eviter des erreur potentiel
    {
        const {friendId} = await request.validateUsing(addFriendValidator)
        const user = auth.user!
        const user_friend = await User.find(friendId)

        if (!user || !user_friend)
        {
            return response.notFound("users not found")
        }

        const existing = await Friend.query()
                        .whereNot('status', 'refused')
                        .where((q) =>
						{
							q.where((user_1) => user_1.where('user_id', user.id).where('friend_id', friendId))
							.orWhere((user_2) => user_2.where('user_id', friendId).where('friend_id', user.id))
        				})
						.first()

        if (existing)
        {
            return response.conflict({ message: 'friend request already exists' })
        }

        const friend = await Friend.create
        ({
            userId: user.id,
            friendId: user_friend.id,
            status: 'pending',
        })
        
        const notification = await Notification.create
        ({
            'receiverId': user_friend.id,
            'senderId': user.id,
            'type': 'friend_request',
            'message': '',
			'requestId': friend.id
        })

		RealtimeService.emit(`user:${notification.receiverId}`, `notification:new`, notification.serialize())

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

	async destroy({auth, params, response}: HttpContext)
	{
		const user = auth.user! 
		const friend = await Friend.find(params.id)

		if (!friend || !user)
		{
			return response.notFound("friend not found")
		}

		if (friend.userId !== user.id && friend.friendId !== user.id)
		{
    		return response.forbidden({ message: 'Not your friendship' })
		}

		const other_friend = await Friend.query()
			  .where('userId', friend.friendId)
			  .where('friendId', friend.userId)
			  .where('status', 'accepted')
			  .first()
		
		if (other_friend)
		{
			const friend_chat = await Chat.query()
			  .whereIn('id', ChatUser.query().select('chat_id').where('user_id', user.id))
			  .whereIn('id', ChatUser.query().select('chat_id').where('user_id', other_friend.userId))
			  .where('num_user', 2)
			  .first()
			if (friend_chat)
			{
				const chat_users = await ChatUser.query().where('chat_id', friend_chat.id)
				for (let i = 0; chat_users && i < chat_users.length; i++)
				{
    				await RealtimeService.leave(chat_users[i].id, `chat:${friend_chat.id}`)
					await chat_users[i].delete()
				}
			}
			await friend_chat?.delete()
			await other_friend?.delete()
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
			.select('id', 'username', 'avatar')

		return response.ok(users)
	}

	async toggleBlock({ auth, params, request, response }: HttpContext)
	{
		const user = auth.user!
		const data = await request.only(['block'])

		if (typeof data.block !== 'boolean')
			return response.badRequest({ message: 'Invalid block value' })

		const friend = await Friend.query()
			.where('id', params.id)
			.where('userId', user.id)
			.where('status', 'accepted')
			.first()

		if (!friend)
			return response.notFound({ message: 'Friendship not found' })

		friend.block = data.block
		await friend.save()

		return response.ok({ block: friend.block })
	}
}