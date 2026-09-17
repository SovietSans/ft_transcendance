import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import User from '#models/user'
import ShopItem from '#models/shop_item'

export default class UserInventory extends BaseModel
{
  	static table = 'users_inventory'

	@column({ isPrimary: true })
	declare id: number

	@column()
	declare userId: number

	@column()
	declare itemId: number

	@column.dateTime({ autoCreate: true })
	declare createdAt: DateTime

	@column.dateTime({ autoCreate: true, autoUpdate: true })
	declare updatedAt: DateTime

	@belongsTo(() => User)
	declare user: BelongsTo<typeof User>

	@belongsTo(() => ShopItem, { foreignKey: 'itemId' })
	declare item: BelongsTo<typeof ShopItem>
}