import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'messages'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('chat_user_id').notNullable().unsigned()
      table.integer('chat_id').notNullable().unsigned()
      .references('id').inTable('chats').onDelete('CASCADE')
      table.string('message').notNullable()
      table.integer('notification_id').nullable().unsigned()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}