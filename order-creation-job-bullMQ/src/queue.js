import { Queue } from "bullmq";

const connection = {
  host: "localhost",
  port: 6379,
};

// Created a queue named "emails" with the specified connection and emailQueue is an instance of the Queue class that represents the "emails" queue and allows you to add jobs to it and manage them.
const emailQueue = new Queue("emails", { connection });

export {
  connection,
  emailQueue,
};
