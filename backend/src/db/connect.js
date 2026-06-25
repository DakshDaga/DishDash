const mongoose = require("mongoose");
const env = require("../config/env");

async function connectDb(uri = env.mongoUri) {
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri);
  return mongoose.connection;
}

async function disconnectDb() {
  await mongoose.connection.close();
}

module.exports = {
  connectDb,
  disconnectDb
};

