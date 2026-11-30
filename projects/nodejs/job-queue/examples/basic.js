import { JobQueue } from "../src/job-queue.js";

const queue = new JobQueue({
  concurrency: 2,
  maxAttempts: 3,
  baseRetryDelayMs: 100,
  handler: async (payload, context) => {
    console.log(`Processing ${context.id}, attempt ${context.attempt}`);
    return { message: `Hello, ${payload.name}!` };
  },
  onEvent: ({ type, job }) => console.log(`[${type}] job=${job.id}`)
});

const first = queue.add({ name: "Ada" });
const second = queue.add({ name: "Grace" });

await queue.drain();
console.log("Final results:", queue.get(first), queue.get(second));
await queue.close();
