const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

let users = 0;

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

io.on("connection", (socket) => {
  users++;
  io.emit("users", users);

  socket.on("draw", (data) => {
    socket.broadcast.emit("draw", data);
  });

  socket.on("rect", (data) => {
    socket.broadcast.emit("rect", data);
  });

  socket.on("cursor", (data) => {
    socket.broadcast.emit("cursor", data);
  });

  socket.on("disconnect", () => {
    users--;
    io.emit("users", users);
  });
});

server.listen(3001, () => console.log("Backend running on 3001"));