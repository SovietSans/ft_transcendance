import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'add_author_foreign_key_to_chats'

  async up() {
    this.schema.alterTable('chats', (table) => {
      table.foreign('author_id').references('id').inTable('chat_users').onDelete('SET NULL')
    })
  }

  async down() {
    this.schema.alterTable('chats', (table) => {
      table.dropForeign('author_id')
    })
  }
}