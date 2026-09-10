import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { messages } from '@vinejs/vine/defaults'
// import { messages } from '@vinejs/vine/defaults'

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
      const data = request.only(['username', 'email', 'password'])
      const user_test = await User.create(data)

      return response.ok(user_test)
  }
  async destroy({params, response}: HttpContext)
  {
      const user_test = await User.find(params.id)
      await user_test?.delete()

      return response.ok({messages: "sup"})
  }
}