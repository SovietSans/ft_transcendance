import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import ChatUser from '#models/chat_user'

export default class Message extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare chatUserId: number

  @column()
  declare chatId: number

  @column()
  declare message: string

  @column()
  declare notificationId: number | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => ChatUser, { foreignKey: 'chatUserId' })
  declare chatUser: BelongsTo<typeof ChatUser>
}