const WebSocket = require('ws');

const wss = new WebSocket.Server({port : 8000});

wss.on('connection', (ws) =>{
    console.log('client Connected');

    ws.on('message', (message) =>{
        wss.clients.forEach(client =>{
            if (client !== wss && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });

    ws.on('close', () => console.log('client disconnected'));
});

console.log('WebSocket server is running on ws://localhost:8000');