import { useEffect, useState, useRef } from 'react'
    export const useWebSocket = (url) => {
        const ws = useRef(null)
        const [messages, setMessages] = useState([])
        const [status, setStatus] = useState('disconnected') // connecting | connected | disconnected | error
        const [error, setError] = useState(null)

        const createSocket = () => {
            if (!url) return
            setStatus('connecting')
            setError(null)

            const socket = new WebSocket(url)
            ws.current = socket

            socket.onopen = () => {
                setStatus('connected')
            }

            socket.onmessage = (evt) => {
                setMessages((prev) => [
                    ...prev,
                    { id: Date.now() + Math.random(), direction: 'received', text: evt.data, time: new Date() },
                ])
            }

            socket.onerror = (evt) => {
                setError('WebSocket error')
                setStatus('error')
            }

            socket.onclose = (evt) => {
                const info = typeof evt?.code !== 'undefined' ? `closed (code=${evt.code})` : 'closed'
                setError(info)
                setStatus('disconnected')
            }

            return socket
        }

        useEffect(() => {
            if (!url) return
            const socket = createSocket()
            return () => {
                if (ws.current) {
                    ws.current.onopen = null
                    ws.current.onmessage = null
                    ws.current.onerror = null
                    ws.current.onclose = null
                    try { ws.current.close() } catch (e) {}
                    ws.current = null
                }
            }
        }, [url])

        const sendMessage = (text) => {
            if (!text) return
            try {
                if (ws.current && ws.current.readyState === WebSocket.OPEN) {
                    ws.current.send(text)
                    setMessages((prev) => [
                        ...prev,
                        { id: Date.now() + Math.random(), direction: 'sent', text, time: new Date() },
                    ])
                } else {
                    setMessages((prev) => [
                        ...prev,
                        { id: Date.now() + Math.random(), direction: 'system', text: 'Socket not open', time: new Date() },
                    ])
                }
            } catch (err) {
                setError(err?.message || String(err))
            }
        }

        const reconnect = () => {
            if (ws.current) {
                try { ws.current.close() } catch (e) {}
                ws.current = null
            }
            createSocket()
        }

        return { messages, sendMessage, status, error, wsRef: ws, reconnect }
    }