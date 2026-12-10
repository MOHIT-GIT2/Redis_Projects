import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

//post view counter incr automatically sets the key if donto exist 
app.post("/post/:postId/view", async (req, res) => {
  const incrementPost = await redis.incr(`post:${req.params.postId}:views`);
  res.send({ message: "View count incremented", postId: req.params.postId, views: incrementPost });
});

app.post("/leaderboard/score", async (req, res) => {
  const { userId, score } = req.body;
  const setPoint= await redis.zincrby("leaderboard", score, userId);
  res.send({ message: "Score updated", user: userId, score: setPoint });
});

app.get("/leaderboard", async (req, res) => {
  const leaderboard = await redis.zrevrange("leaderboard", 0, 9, "WITHSCORES");
  res.send({ leaderboard });
});

app.get("/leaderboard/:userId/rank", async (req, res) => {
  const rank = await redis.zrevrank("leaderboard", req.params.userId);
  res.send({ userId: req.params.userId, rank: rank !== null ? rank + 1 : null });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});