const { Server } = require('socket.io')

const initSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: '*' }
  })

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    socket.on('joinRoom', (roomId) => {
      socket.join(roomId)
    })

    socket.on('sendMessage', (data) => {
      io.to(data.roomId).emit('receiveMessage', data)
    })

    socket.on('disconnect', () => {
      console.log('User disconnected')
    })
  })
}

module.exports = { initSocket }