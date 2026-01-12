const mongoose = require('mongoose')

const chatSchema = new mongoose.Schema(
  {
    name: String
  },
  { timestamps: true }
)

module.exports = mongoose.model('Chat', chatSchema)