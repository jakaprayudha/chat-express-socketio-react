import { useEffect, useState } from 'react'
import { socket } from './socket'
import './App.css'

function App() {
  const ROOM_ID = 'room1'
  const getMyId = () => {
  let id = localStorage.getItem('my_id')
  if (!id) {
    id = 'user-' + Math.random().toString(36).substring(2, 9)
    localStorage.setItem('my_id', id)
  }
  return id
}

const MY_ID = getMyId()

  const [msg, setMsg] = useState('')
  const [messages, setMessages] = useState([])

  useEffect(() => {
    socket.emit('joinRoom', ROOM_ID)

    socket.on('receiveMessage', (data) => {
      setMessages((prev) => [...prev, data])
    })

    return () => socket.off('receiveMessage')
  }, [])

  const sendMessage = () => {
    if (!msg.trim()) return

    socket.emit('sendMessage', {
      roomId: ROOM_ID,
      message: msg,
      sender: MY_ID
    })

    setMsg('')
  }

  return (
    <div className="chat-container">
      <div className="chat-header">Realtime Chat</div>

      <div className="chat-messages">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`chat-bubble ${
              m.sender === MY_ID ? 'me' : 'other'
            }`}
          >
            {m.message}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Ketik pesan..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  )
}

export default App