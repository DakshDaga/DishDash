const http = require("http");
const createApp = require("./app");
const env = require("./config/env");
const { connectDb } = require("./db/connect");
const createSocketServer = require("./modules/realtime/socket");

async function startServer() {
  await connectDb();

  const httpServer = http.createServer();
  const io = createSocketServer(httpServer);
  const app = createApp(io);

  httpServer.on("request", app);

  httpServer.listen(env.port, () => {
    console.log(`DishDash API running on port ${env.port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start DishDash API", error);
  process.exit(1);
});

