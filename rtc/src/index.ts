// rtc/src/index.ts
import { Server } from 'socket.io'
import { createAdapter } from '@socket.io/redis-adapter'
import { Redis } from 'ioredis'

const pub = new Redis(process.env.REDIS_URL!)
const sub = pub.duplicate()
const events = pub.duplicate()

const io = new Server(3334, { transports: ['websocket'] })
io.adapter(createAdapter(pub, sub))

// Validate the token against Adonis
io.use(async (socket, next) => {
  const token = socket.handshake.auth.token
  const res = await fetch(`${process.env.API_URL}/user/me`, {
	  method: 'GET',
	  credentials: 'include',
    headers: 
	  {
	  	'Content-Type': 'application/json'
	  },
  })
  if (!res.ok) 
    return next(new Error('unauthorized'))
  socket.data.user = await res.json()
  next()
})

io.on('connection', async (socket) => {
  socket.join(`user:${socket.data.user.id}`)

  socket.on('chat:join', async (chatId, ack) => {
    // Ask Adonis if this user may join (add an internal route for it)
    const res = await fetch(`${process.env.API_URL}/chat/${chatId}`, {
		  method: 'GET',
		  credentials: 'include',
    	headers: 
		  {
		  	'Content-Type': 'application/json'
		  },
    })
    if (!res.ok) 
      return ack?.({ ok: false })
    socket.join(`chat:${chatId}`)
    ack?.({ ok: true })
  })
})

// Relay Adonis events to rooms
events.subscribe('socket:events')
events.on('message', (_ch, payload) => {
  const { room, event, data } = JSON.parse(payload)
  io.to(room).emit(event, data)
})