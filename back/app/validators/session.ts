import vine from '@vinejs/vine'

export const userLoginValidator = vine.compile(
	vine.object
	({
		username: vine.string(),
		password: vine.string(),
	})
)