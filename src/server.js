import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(env.port, () => {
      console.log("=================================");
      console.log("🚀 EMS Backend Started");
      console.log(`🌍 Environment: ${env.nodeEnv}`);
      console.log(`📡 Server Port: ${env.port}`);
      console.log("=================================");
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();
