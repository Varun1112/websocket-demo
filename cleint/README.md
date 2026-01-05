## WebSocket: Why `useRef` is used

- **Stable holder:** `useRef` provides a single, stable container that keeps the WebSocket instance across renders without triggering re-renders.
- **Mutable without state:** you can update `ws.current` to the active socket so functions like `sendMessage()` always access the latest connection.
- **Avoids stale closures:** a regular local variable won't persist between renders, and storing the socket in `useState` would cause unnecessary re-renders when the instance changes.
- **Simple cleanup:** the ref makes it easy to close and null out the socket in cleanup code without affecting the UI.
 s