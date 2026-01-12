const express = require('express')
const Chat = require('../models/Chat')
const router = express.Router()

router.post('/', async (req, res) => {
  const chat = await Chat.create({ name: req.body.name })
  res.json(chat)
})

router.get('/', async (req, res) => {
  const chats = await Chat.find()
  res.json(chats)
})

module.exports = router