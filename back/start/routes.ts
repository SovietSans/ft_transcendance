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

router.get('/', async () =>
{
  return 'API is working!'
})

router.get('/users', [UserControllers, 'index'])

router.get('/users/:id', [UserControllers, 'show'])

router.post('/users', [UserControllers, 'store'])

router.delete('/users/:id', [UserControllers, 'destroy'])