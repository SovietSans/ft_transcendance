import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema
{
	protected tableName = 'blackjack_hands'

	async up()
	{
		this.schema.createTable(this.tableName, (table) =>
		{
			table.increments('id')

			table.integer('round_id').notNullable().unsigned()
			.references('id').inTable('blackjack_rounds').onDelete('CASCADE')
			table.integer('user_id').notNullable().unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
			table.integer('wallet_id').notNullable().unsigned()
			.references('id').inTable('wallets').onDelete('CASCADE')

			table.integer('bet_amount').nullable()
			table.json('cards').nullable()
			table.integer('payout_amount').nullable()

			table.enum('status', ['spectator', 'playing', 'stand', 'bust', 'blackjack']).notNullable().defaultTo('spectator')
			table.enum('result', ['win', 'lose', 'push']).nullable()

			table.timestamp('created_at')
			table.timestamp('updated_at')
		})
	}

	async down()
	{
		this.schema.dropTable(this.tableName)
	}
}