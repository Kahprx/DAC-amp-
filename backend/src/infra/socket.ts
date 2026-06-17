import { Server as HttpServer } from 'http'
import { Server, Socket } from 'socket.io'

let io: Server | null = null

export function initSocket(server: HttpServer) {
  io = new Server(server, {
    cors: { origin: '*' }
  })

  io.on('connection', (socket: Socket) => {
    console.log('socket connected', socket.id)
    socket.on('disconnect', () => console.log('socket disconnected', socket.id))
  })

  return io
}

export function getIO() {
  if (!io) throw new Error('Socket.io not initialized')
  return io
}
