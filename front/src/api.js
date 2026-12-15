import { io } from 'socket.io-client'
import { onMounted, onBeforeUnmount } from 'vue'

const apiUrl = new URL(window.location.href)
apiUrl.protocol = 'https:'
apiUrl.port = '8443'

export function useSocketEvent(event, handler) {
	const safe = (...args) => {
		try { handler(...args) }
		catch (e) { console.error(`socket handler "${event}" failed:`, e) }
	}

	onMounted(() => {
		SOCKET.on(event, safe)
		if (!SOCKET.active)
			SOCKET.connect()
	})

	onBeforeUnmount(() => {
		SOCKET.off(event, safe)
	})
}

export const API_URL = `${apiUrl.origin}/backend`

export const SOCKET = io(apiUrl.origin, {
  path: '/backend/socket.io',
  transports: ['websocket'],
  auth: async (cb) => {
    const res = await fetch(`${API_URL}/socket/ticket`, {
      method: 'POST',
      credentials: 'include',
    })
    const { ticket } = await res.json()
    cb({ ticket })
  },
})
const frontUrl = new URL(window.location.href)
frontUrl.protocol = 'https:'
frontUrl.port = '8443'

export const FRONT_URL = frontUrl.origin
