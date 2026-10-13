import { BaseModel, column, belongsTo, } from '@adonisjs/lucid/orm'
import type { BelongsTo, } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import Round from '#models/blackjack_round'

export default class Hand extends BaseModel
{
	@column({ isPrimary: true })
	declare id: number

	@column()
	declare roundId: number

	@column()
	declare userId: number

	@column()
	declare walletId: number

	@column()
	declare betAmount: number

	@column()
	declare cards: string

	@column()
	declare status: string

	@column()
	declare result: string

	@column.dateTime({ autoCreate: true })
	declare createdAt: DateTime

	@column.dateTime({ autoCreate: true, autoUpdate: true })
	declare updatedAt: DateTime

	@belongsTo(() => Round)
	declare round: BelongsTo<typeof Round>
}