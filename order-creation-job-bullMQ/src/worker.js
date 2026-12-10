import {Worker} from 'bullmq';
import {connection} from './queue.js';  

//worker to process jobs from the emailQueue has 3 properties: name of the queue, a processor function and connection to redis
const worker = new Worker(
  'emails',
  async (job) => {
    console.log(`Processing job ${job.id} with data:`, job.data, job.name);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(`Job ${job.id} completed`);
  },
  { connection }
);

worker.on('completed', (job) => {
  console.log(`Job ${job.id} has been completed`);
});

worker.on('failed', (job, err) => {
  console.log(`Job ${job.id} has failed with error: ${err.message}`);
});

