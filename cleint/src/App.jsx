import { useEffect, useRef, useState } from 'react'
import { useWebSocket } from './useWebSocket'
import './App.css'

const WS_URL = 'ws://localhost:8080'

function App() {
  const [uri, setUri] = useState(WS_URL)
  const { messages, sendMessage, status, error, wsRef, reconnect } = useWebSocket(uri)
  const [input, setInput] = useState('')
  const listRef = useRef(null)

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = () => {
    if (!input) return
    sendMessage(input)
    setInput('')
  }

  const statusMap = {
    connecting: 'Connecting',
    connected: 'Connected',
    disconnected: 'Disconnected',
    error: 'Error',
  }

  const isConnected = status === 'connected'

  return (
    <div id="root" className="ws-container">
      <h1>WebSocket Echo Demo</h1>

      <div className={`status ${status || ''}`}>Status: {statusMap[status] || status}</div>
      <div className="controls">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isConnected ? 'Type a message...' : 'Disconnected'}
          disabled={!isConnected}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend} disabled={!isConnected || !input}>
          Send
        </button>
      </div>

      <div className="messages" ref={listRef}>
        {messages.map((m) => (
          <div key={m.id} className={`message ${m.direction}`}>
            <div className="meta">
              <span className="dir">{m.direction === 'sent' ? 'Sent' : m.direction === 'received' ? 'Received' : 'System'}</span>
              <span className="time">{m.time ? new Date(m.time).toLocaleTimeString() : ''}</span>
            </div>
            <div className="text">{m.text}</div>
          </div>
        ))}
      </div>

      {error && <div className="error">{error}</div>}
    </div>
  )
}

export default App
