import app from "./app.js";
import dotenv from "dotenv";
import { connectDB } from "./config/connectDB.js";
import { redisConnect } from "./config/redis.config.js";
import { rabbitMQConnect } from "./config/rabbitmq.config.js";
dotenv.config();

const PORT = process.env.PORT || 4002;

const startServer = async (): Promise<void> => {
  try {
    await connectDB()
    await redisConnect()
    await rabbitMQConnect()
    app.listen(PORT, () => {
      console.log(`Auth service is succesfully running at port number: "http://localhost:${PORT}"`);
    });
  } catch (error) {
    console.log("Error in connection",error);
    process.exit(1)
  }
};
startServer();
