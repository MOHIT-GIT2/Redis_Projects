import express from "express";
import { connection, emailQueue } from "./queue.js";

const app = express();

app.use(express.json());

app.post("/welcome-email", async (req, res) => {
  const job = await emailQueue.add(
    "Send-welcome-email",
    {
      to: req.body.to,
      name: req.body.name || "Learner",
    },
    {
      attempts: 3, // Number of retry attempts
      backoff: {
        type: "exponential", // Backoff strategy
        delay: 1000, // Initial delay in milliseconds
      },
    },
  );
  res.json({ message: "Job added to the queue", jobId: job.id });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
