import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema
{
	protected tableName = 'users_inventory'

	async up()
	{
		this.schema.createTable(this.tableName, (table) =>
		{
			table.increments('id')

			table.integer('user_id').notNullable().unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
			table.integer('item_id').notNullable().unsigned()
			.references('id').inTable('shop_items').onDelete('CASCADE')

			table.timestamp('created_at').notNullable().defaultTo(this.now())
			table.timestamp('updated_at').nullable()
		})
	}

	async down()
	{
		this.schema.dropTable(this.tableName)
	}
}