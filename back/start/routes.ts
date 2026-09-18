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
import SessionController from '#controllers/sessionController'

router.get('/', async () =>
{
	return 'API is working!'
})

router.get('/users', [UserControllers, 'index'])

router.get('/users/:id', [UserControllers, 'show'])

router.post('/users', [UserControllers, 'store'])

router.delete('/users/:id', [UserControllers, 'destroy'])

router.get('/wallets', [WalletController, 'index'])

router.get('/wallets/:id', [WalletController, 'show'])

router.get('/shop_items', [ShopItemsController, 'index'])

router.get('/shop_items/:id', [ShopItemsController, 'show'])

router.post('/shop_items', [ShopItemsController, 'store'])

router.post('/shop_items/:id/buy', [ShopItemsController, 'buy'])

router.delete('/shop_items/:id', [ShopItemsController, 'destroy'])

router.get('/inventory', [UserInventoryController, 'index'])

router.post('/login', [SessionController, 'store'])