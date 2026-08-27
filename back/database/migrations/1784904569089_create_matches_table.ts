import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema
{
	protected tableName = 'matches'

	async up()
	{
  		this.schema.createTable(this.tableName, (table) =>
		{
			table.increments('id')

			table.integer('roomd_id').unsigned()
			.references('id').inTable('game_rooms').onDelete('CASCADE')
			table.integer('player1_id').notNullable().unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
			table.integer('player2_id').notNullable().unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
			table.integer('player3_id').notNullable().unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
			table.integer('player4_id').notNullable().unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
			table.enum('status', ['ongoing', 'finished']).notNullable().defaultTo('ongoing')
			table.timestamp('end_at')

			table.timestamp('created_at')
			table.timestamp('updated_at')
		})
	}

	async down()
	{
		this.schema.dropTable(this.tableName)
	}
}