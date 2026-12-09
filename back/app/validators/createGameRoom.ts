import vine from '@vinejs/vine'

export const createGameRoomValidator = vine.compile(
	vine.object
	({
		name: vine.string().minLength(1).maxLength(15),
		password: vine.string().minLength(8),
	})
)