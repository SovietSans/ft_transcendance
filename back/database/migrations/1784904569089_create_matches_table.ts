import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema
{
	protected tableName = 'matches'

	async up()
	{
  		this.schema.createTable(this.tableName, (table) =>
		{
			table.increments('id')

			table.integer('room_id').unsigned()
			.references('id').inTable('game_rooms').onDelete('CASCADE')
			table.integer('player_1_id').notNullable().unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
			table.integer('player_2_id').notNullable().unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
			table.integer('score_player_1').notNullable()
			table.integer('score_player_2').notNullable()
			table.integer('winner_id').unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
			table.enum('status', ['ongoing', 'finished']).notNullable().defaultTo('ongoing')

			table.timestamp('started_at')
			table.timestamp('updated_at')
			table.timestamp('end_at')
		})
	}

	async down()
	{
		this.schema.dropTable(this.tableName)
	}
}