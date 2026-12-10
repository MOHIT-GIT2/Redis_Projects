import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("/user/:userId/json", async (req, res) => {
    await redis.set(`user:${req.params.userId}:json`, JSON.stringify(req.body));
    res.json({ savedAs: "User profile saved as JSON" });
});

app.get("/user/:userId/json", async (req, res) => {
    const userProfile = await redis.get(`user:${req.params.userId}:json`);
    res.json({ userProfile: userProfile?JSON.parse(userProfile) : null });
});

app.post("/user/:userId/hash", async (req, res) => {
    await redis.hset(`user:${req.params.userId}:hash`, req.body);
    res.json({ savedAs: "User profile saved as Hash" });
});

app.get("/user/:userId/hash", async (req, res) => {
    const userProfile = await redis.hgetall(`user:${req.params.userId}:hash`);
    res.json({userProfile});
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
