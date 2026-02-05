const WebSocket = require("ws");
const Message = require("./models/Message");
const User = require("./models/User");

const clients = new Map();

function setupWebSocket(server) {
    const wss = new WebSocket.Server({ server });

    wss.on("connection", (ws) => {

        ws.on("message", async (data) => {
            const msg = JSON.parse(data);

            if (msg.type === "join") {
                clients.set(msg.username, ws);
                await User.updateOne({ username: msg.username }, { online: true });
                broadcastPresence();
            }

            if (msg.type === "message") {
                await Message.create(msg);

                // send to receiver
                if (clients.has(msg.receiver)) {
                    clients.get(msg.receiver).send(JSON.stringify(msg));
                }

                // send back to sender (THIS WAS MISSING)
                if (clients.has(msg.sender)) {
                    clients.get(msg.sender).send(JSON.stringify(msg));
                }
            }

        });

        ws.on("close", async () => {
            for (let [user, socket] of clients.entries()) {
                if (socket === ws) {
                    clients.delete(user);
                    await User.updateOne({ username: user }, { online: false });
                }
            }
            broadcastPresence();
        });

        function broadcastPresence() {
            const users = Array.from(clients.keys());
            clients.forEach(ws =>
                ws.send(JSON.stringify({ type: "presence", users }))
            );
        }
    });
}

module.exports = setupWebSocket;
