import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import Hand from '#models/blackjack_hand'

export default class BlackjackRounds extends BaseModel
{
	@column({ isPrimary: true })
	declare id: number

	@column()
	declare roumId: number

	@column()
	declare dealer: string

	@column()
	declare status: string

	@column.dateTime({ autoCreate: true })
	declare createdAt: DateTime

	@column.dateTime({ autoCreate: true, autoUpdate: true })
	declare updatedAt: DateTime

	@hasMany(() => Hand)
	declare hands: HasMany<typeof Hand>
}
