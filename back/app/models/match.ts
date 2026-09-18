import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import GameRoom from '#models/game_room'
import User from '#models/user'

export default class Match extends BaseModel
{
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare roomId: number | null

  @column()
  declare player1Id: number

  @column()
  declare player2Id: number

  @column()
  declare scorePlayer1: number

  @column()
  declare scorePlayer2: number

  @column()
  declare winnerId: number | null

  @column()
  declare status: string

  @column.dateTime({ autoCreate: true })
  declare startedAt: DateTime

  @column.dateTime({ autoCreate: true })
  declare updatedAt: DateTime
  
  @column.dateTime()
  declare endedAt: DateTime | null

  @belongsTo(() => GameRoom, { foreignKey: 'roomId' })
  declare room: BelongsTo<typeof GameRoom>

  @belongsTo(() => User, { foreignKey: 'player1Id' })
  declare player1: BelongsTo<typeof User>

  @belongsTo(() => User, { foreignKey: 'player2Id' })
  declare player2: BelongsTo<typeof User>
}