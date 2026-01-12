const express = require('express')
const http = require('http')
const cors = require('cors')
const { Server } = require('socket.io')
require('dotenv').config()

const connectDB = require('./config/db')
const Message = require('./models/Message')

connectDB()

const app = express()
const server = http.createServer(app)

app.use(cors())
app.use(express.json())

// ROUTES
app.use('/api/chats', require('./routes/chat.routes'))
app.use('/api/messages', require('./routes/message.routes'))
app.use('/api/auth', require('./routes/auth.routes'))

// HEALTH CHECK
app.get('/health', (req, res) => {
  res.json({ status: 'OK' })
})

// SOCKET
const io = new Server(server, {
  cors: { origin: '*' }
})

io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  socket.on('joinRoom', (roomId) => {
    socket.join(roomId)
    console.log(`join room ${roomId}`)
  })

 socket.on('sendMessage', async (data) => {
  const saved = await Message.create({
    roomId: data.roomId,
    message: data.message,
    sender: data.sender
  })

  io.to(data.roomId).emit('receiveMessage', saved)
})

  socket.on('disconnect', () => {
    console.log('User disconnected')
  })
})

server.listen(process.env.PORT, () => {
  console.log('Server running on port', process.env.PORT)
})