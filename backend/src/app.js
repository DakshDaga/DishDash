const cors = require("cors");
const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const env = require("./config/env");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");
const dishesRoutes = require("./modules/dishes/dishes.routes");
const dishesController = require("./modules/dishes/dishes.controller");

function createApp(io = null) {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.clientUrl,
      credentials: true
    })
  );
  app.use(express.json({ limit: "30kb" }));

  if (env.nodeEnv !== "test") {
    app.use(morgan("dev"));
  }

  app.use((req, _res, next) => {
    req.io = io;
    next();
  });

  app.get("/api/health", (_req, res) => {
    res.status(200).json({
      success: true,
      message: "DishDash API is healthy",
      data: {
        status: "ok"
      }
    });
  });

  app.use("/api/dishes", dishesRoutes);

  if (env.nodeEnv !== "production") {
    app.patch("/api/dev/simulate-toggle/:dishId", dishesController.toggleDish);
  }

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;

