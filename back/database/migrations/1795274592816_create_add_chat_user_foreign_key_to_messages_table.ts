import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'add_chat_user_foreign_key_to_messages'

  
  async up() {
    this.schema.alterTable('messages', (table) => {
      table.foreign('chat_user_id').references('id').inTable('chat_users').onDelete('SET NULL')
    })
  }

  async down() {
    this.schema.alterTable('messages', (table) => {
      table.dropForeign('chat_user_id')
    })
  }
}