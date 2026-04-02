require('dotenv').config()
const express = require('express')
require('./config/db')
const router = require('./Router/route')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')
const path = require('path')

const Notification = require('./models/notificationmodel')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/uploads', express.static('./uploads'))

app.use(router)

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
})

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id)

  socket.on('join', async (role) => {
    console.log('Role received:', role)

    if (role === 'admin') {
      socket.join('admin')
      console.log('Admin joined room')
    }

    if (role === 'traditio User') {
      socket.join('users')
      console.log('Traditio User joined room')

      const notifications = await Notification.find()
        .sort({ createdAt: -1 })

      socket.emit('loadNotifications', notifications)
    }
  })

  socket.on('sendNotification', async (data) => {
    try {
      const notification = new Notification({
        title: data.title,
        message: data.message,
      })

      await notification.save()
      io.to('users').emit('receiveNotification', notification)

    } catch (error) {
      console.error('Notification Error:', error)
    }
  })
  
  //delete
    socket.on('deleteNotification', async (id) => {
    try {
      await Notification.findByIdAndDelete(id)

      // notify all users
      io.to('users').emit('notificationDeleted', id)

      console.log('Notification deleted:', id)
    } catch (err) {
      console.log(err)
    }
  })

  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id)
  })
})
const PORT = process.env.PORT || 3000
server.listen(PORT, () =>
  console.log(`Traditio Server running on port ${PORT}`)
)
