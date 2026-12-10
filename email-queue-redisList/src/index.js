import redis from "ioredis";
import express from "express";

const app = express();
app.use(express.json());
const Redis = new redis(process.env.REDIS_URL || "redis://localhost:6379"); 

const QUEUE_KEY = "queue:emails";

app.post("/emails", async (req, res) => {
    const job = {
        to: req.body.to,
        subject: req.body.subject || "No Subject",
        body: req.body.body || "No Body",
        createdAt: new Date().toISOString()
    };
    await Redis.lpush(QUEUE_KEY, JSON.stringify(job));
    res.json({ queued: true, job });
});

app.get("/emails/process-one", async (req, res) => {
    const rawJobs = await Redis.rpop(QUEUE_KEY);
    const job = rawJobs ? JSON.parse(rawJobs) : null;
    res.json({ message: "Job processed", job });
});

app.listen(3000, () => {
    console.log("Email queue service running on port 3000");
});