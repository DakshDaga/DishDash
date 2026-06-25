const { Server } = require("socket.io");
const env = require("../../config/env");

function createSocketServer(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: env.clientUrl,
      methods: ["GET", "PATCH"]
    }
  });

  io.on("connection", (socket) => {
    socket.emit("connected", {
      socketId: socket.id,
      message: "Connected to DishDash live updates"
    });
  });

  return io;
}

module.exports = createSocketServer;

