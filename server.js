const http = require("http");
const mongoose = require("mongoose");
const app = require("./src/app");
const config = require("./src/config");

const server = http.createServer(app);

async function start() {
  if (!config.mongoUri) {
    console.error("MONGO_URI not set in environment");
    process.exit(1);
  }

  await mongoose.connect(config.mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });

  server.listen(config.port, () => {
    console.log("Server started on port " + config.port);
  });
}

start().catch(err => {
  console.error("Failed to start server", err);
  process.exit(1);
});
