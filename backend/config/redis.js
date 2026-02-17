// config/redis.js
const { createClient } = require("redis");

const redisClient = createClient({
  url: process.env.REDIS_URL || "redis://127.0.0.1:6379",
});

const connectRedis = async () => {
  try {
    redisClient.on("connect", () => {
      console.log("✅ Redis Connected");
    });

    redisClient.on("error", (err) => {
      console.error("❌ Redis Error:", err);
    });

    await redisClient.connect();
  } catch (error) {
    console.error("Redis connection failed:", error);
    process.exit(1);
  }
};

module.exports = {
  redisClient,
  connectRedis,
};
