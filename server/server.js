const express = require("express");
const http = require("http");
const cors = require("cors");
const path = require("path");

require("./db");

const authRoutes = require("./routes/auth");
const setupWebSocket = require("./websocket");

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

app.use("/auth", authRoutes);

const server = http.createServer(app);
setupWebSocket(server);

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
