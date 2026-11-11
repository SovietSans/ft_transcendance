import vine from '@vinejs/vine'

export const betValidator = vine.compile(
	vine.object
	({
		bet: vine.number().withoutDecimals().min(1).max(10000),
	})
)