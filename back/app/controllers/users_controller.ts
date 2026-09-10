import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class Users
{
  async index({response}: HttpContext)
  {
    const user_test = await User.all()

    return response.ok(user_test)
  }

  async show({params, response}: HttpContext)
  {
	  const user_test = await User.find(params.id)
    if (!user_test)
    {
      return response.notFound({messages: "not found"})
    }
    return response.ok(user_test)
  }

  async store({request, response}: HttpContext)
  {
      const data = request.only(['username', 'email', 'passwordHash'])
      const user_test = await User.create(data)

      return response.ok(user_test)
  }

  async destroy({params, response}: HttpContext)
  {
    const user_test = await User.find(params.id)

    if (!user_test)
    {
        return response.notFound({ message: 'not found' })
    }

    await user_test.delete()

    return response.ok({ message: 'deleted' })
  }
}