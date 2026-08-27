import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema
{
	protected tableName = 'shop_items'

	async up()
	{
		this.schema.createTable(this.tableName, (table) =>
		{
			table.increments('id')

			table.string('name').notNullable()
			table.integer('price').notNullable()
			table.string('type') //avatar, skin et autres plus tard

			table.timestamp('created_at').notNullable().defaultTo(this.now())
			table.timestamp('updated_at').nullable()
		})
	}

	async down()
	{
		this.schema.dropTable(this.tableName)
	}
}