/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

import UserControllers from '#controllers/users_controller'
import ShopItemsController from '#controllers/shop_items_controller'
import UserInventoryController from '#controllers/users_inventory_controller'
import WalletController from '#controllers/wallets_controller'
import FriendController from '#controllers/friends_controller'
import GameRoomController from '#controllers/game_rooms_controller'
import RoomInviteController from '#controllers/room_invites_controller'
import RoomParticipantController from '#controllers/rooms_participants_controller'
import SessionController from '#controllers/sessionController'
import NotificationsController from '#controllers/notifications_controller'
import FriendRequestController from '#controllers/friend_request_controller'
import InviteRequestController from '#controllers/invite_request_controller'
import SocketsController from '#controllers/sockets_controller'
import MessagesController from '#controllers/messages_controller'
import ChatUsersController from '#controllers/chat_users_controller'
import ChatsController from '#controllers/chats_controller'
import UsersController from '#controllers/users_controller'
import BlackjackHandController from '#controllers/blackjack_hand_controller'
import BlackjackRoundController from '#controllers/blackjack_round_controller'


import { middleware } from '#start/kernel'
import { apiThrottle, ipThrottle } from './limiter.js'

router.get('/', async () =>
{
	return 'API is working!'
})

router.get('/users/me', [UserControllers, 'me']).use(middleware.auth())

router.delete('/users/me', [UserControllers, 'destroy']).use(middleware.auth())

// router.get('api/users', [UserControllers, 'index']).use(middleware.apiKey())

router.post('users/api_key', [UserControllers, 'generateApiKey']).use(middleware.auth())

router.put('/users/me', [UserControllers, 'update']).use(middleware.auth())

router.post('users/logout', [UserControllers, 'logout']).use(middleware.auth())

router.get('/users', [UserControllers, 'index'])

router.get('/users/:id', [UserControllers, 'show'])

router.post('/users', [UserControllers, 'store'])



router.get('/wallets/me', [WalletController, 'me']).use(middleware.auth())

router.get('/wallets', [WalletController, 'index'])

router.get('/wallets/:id', [WalletController, 'show'])



router.get('/friend/me', [FriendController, 'me']).use(middleware.auth())

router.get('/friends', [FriendController, 'index'])

router.get('/friend/:id', [FriendController, 'show'])

router.post('/friends', [FriendController, 'store']).use(middleware.auth())

router.delete('/friend/:id', [FriendController, 'destroy']).use(middleware.auth())

router.get('/friends/search', [FriendController, 'search_friends']).use(middleware.auth())



router.get('/rooms', [GameRoomController, 'index'])

router.get('/rooms/:id', [GameRoomController, 'show'])

router.post('/rooms', [GameRoomController, 'store']).use(middleware.auth())

router.delete('/rooms/:id', [GameRoomController, 'destroy']).use(middleware.auth())

router.post('/rooms/:id/join', [GameRoomController, 'join']).use(middleware.auth())

router.post('/rooms/:id/leave', [GameRoomController, 'leave']).use(middleware.auth())

router.get('/rooms/:id/me', [GameRoomController, 'me']).use(middleware.auth())

router.post('/rooms/:id/becomeGuest', [GameRoomController, 'becomeGuest']).use(middleware.auth())

router.post('/rooms/:id/becomeSpectator', [GameRoomController, 'becomeSpectator']).use(middleware.auth())

router.post('/rooms/:id/leave', [GameRoomController, 'leave']).use(middleware.auth())


router.post('/hand/:id/hit', [BlackjackHandController, 'hit']).use(middleware.auth())

router.post('/hand/:id/double', [BlackjackHandController, 'double']).use(middleware.auth())

router.post('/hand/:id/stay', [BlackjackHandController, 'stay']).use(middleware.auth())

router.post('/hand/:id/split', [BlackjackHandController, 'split']).use(middleware.auth())



router.get('/round', [GameRoomController, 'index'])

router.post('/round/:id/start', [BlackjackRoundController, 'start']).use(middleware.auth())

router.get('/round/:id/current', [BlackjackRoundController, 'current']).use(middleware.auth())



router.get('/invite/me', [RoomInviteController, 'me']).use(middleware.auth())

router.get('/invites', [RoomInviteController, 'index'])

router.get('/invite/:id', [RoomInviteController, 'show'])

router.post('/invites', [RoomInviteController, 'store'])

router.delete('/invite/:id', [RoomInviteController, 'destroy'])


router.get('/participants', [RoomParticipantController, 'index'])

router.get('/participant/:id', [RoomParticipantController, 'show'])

router.post('/participants', [RoomParticipantController, 'store'])

router.delete('/participant/:id', [RoomParticipantController, 'destroy'])




router.group(() =>
{
	router.get('/users', [UsersController, 'index'])
	//endpoint
})
	.prefix('/api')
	.use([ipThrottle, middleware.apiKey(), apiThrottle])







router.get('/shop_items', [ShopItemsController, 'index'])

router.get('/shop_items/:id', [ShopItemsController, 'show'])

router.post('/shop_items', [ShopItemsController, 'store'])

router.post('/shop_items/:id/buy', [ShopItemsController, 'buy'])

router.delete('/shop_items/:id', [ShopItemsController, 'destroy'])


router.get('/notification/me', [NotificationsController, 'me']).use(middleware.auth())

router.get('/notifications', [NotificationsController, 'index'])

router.get('/notification/:id', [NotificationsController, 'show'])

router.post('/notifications', [NotificationsController, 'store'])

router.delete('/notification/:id', [NotificationsController, 'destroy'])


router.post('/messages/chat', [MessagesController, 'chat']).use(middleware.auth())

router.post('/messages/me', [MessagesController, 'me']).use(middleware.auth())

router.get('/messages', [MessagesController, 'index'])

router.get('/message/:id', [MessagesController, 'show'])

router.post('/messages', [MessagesController, 'store']).use(middleware.auth())

router.delete('/message/:id', [MessagesController, 'destroy'])


router.post('/chat_users/me', [ChatUsersController, 'me']).use(middleware.auth())

router.get('/chat_users', [ChatUsersController, 'index'])

router.get('/chat_user/:id', [ChatUsersController, 'show'])

router.post('/chat_users', [ChatUsersController, 'store']).use(middleware.auth())

router.delete('/chat_user/:id', [ChatUsersController, 'destroy'])


//router.post('/chat/friend', [ChatsController, 'chat']).use(middleware.auth())

router.post('/chats/me', [ChatsController, 'me']).use(middleware.auth())

router.get('/chats', [ChatsController, 'index'])

router.get('/chat/:id', [ChatsController, 'show'])

router.post('/chats', [ChatsController, 'store'])

router.delete('/chat/:id', [ChatsController, 'destroy'])


router.get('/friend_request/me', [FriendRequestController, 'me']).use(middleware.auth())


router.post('/friend_request', [FriendRequestController, 'store'])


router.post('/invite_request', [InviteRequestController, 'store'])


router.get('/inventory', [UserInventoryController, 'index'])


router.post('/login', [SessionController, 'store'])


router.post('/socket/ticket', [SocketsController, 'ticket']).use(middleware.auth())