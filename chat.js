const WebSocket = require('ws');

const chatServer = new WebSocket.Server({ port: 3003 });
console.log('Server created');

let messages = [];

chatServer.on('connection', (ws) => {

    ws.on('message', (message) => {
        console.log('someone sent ${message}');
        chatServer.clients.forEach((client) => {
            client.send(message.toString());
        });
    });

    ws.on('close', () => {
        console.log('Tata Bye Bye');
    });
});