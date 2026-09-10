/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import UserControllers  from '#controllers/users_controller'

router.get('/', async () => {})
router.get('/users', async () => [UserControllers, 'index'])
router.get('/users/id', async () => [UserControllers, 'show'])
router.get('/users', async () => [UserControllers, 'store'])
router.get('/users/id', async () => [UserControllers, 'destroy'])
