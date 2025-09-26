const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8000 });

wss.on('connection', (ws) => {
  console.log('client Connected');

  ws.on('message', (message) => {
    const text = message.toString();
    console.log('Received message:', message);
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(text);
        console.log('Sent message to a client');
      }
    });
  });

  ws.on('close', () => {
    console.log('client disconnected');
  });
});

console.log('WebSocket server is running on ws://localhost:8000');
