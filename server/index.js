import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (socket) => {
  console.log("🟢 Client connected");

  socket.on("message", (data) => {
    console.log("📩 Received:", data.toString());

    // send back to all connected clients
    wss.clients.forEach((client) => {
      if (client.readyState === socket.OPEN) {
        client.send(data.toString());
      }
    });
  });

  socket.on("close", () => {
    console.log("🔴 Client disconnected");
  });
});

console.log("🚀 WebSocket server running at ws://localhost:8080");
