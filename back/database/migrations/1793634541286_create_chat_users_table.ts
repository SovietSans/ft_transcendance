import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'chat_users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      
      table.integer('user_id').unique().notNullable().unsigned()
			.references('id').inTable('users').onDelete('CASCADE')
      table.integer('chat_id').unique().notNullable().unsigned()
      .references('id').inTable('chats').onDelete('CASCADE')
      table.enum('status', ['user', 'author', 'moderator', 'admin']).notNullable().defaultTo('user')
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}