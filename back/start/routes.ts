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
// import ShopItemsController from '#controllers/shop_items_controller'
import WalletController from '#controllers/wallets_controller'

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

// router.get('/items', [ShopItemsController, 'index'])

// router.get('/items/:id', [ShopItemsController, 'show'])

// router.post('/items', [ShopItemsController, 'store'])

// router.delete('/items/:id', [ShopItemsController, 'destroy'])
