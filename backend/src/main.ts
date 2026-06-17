import http from 'http'
import app from './app'
import { initSocket } from './infra/socket'
import { PORT } from './config'

const server = http.createServer(app)

initSocket(server)

server.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`)
})
