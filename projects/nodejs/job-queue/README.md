# In-memory Job Queue

A small asynchronous job queue built with Node.js and no runtime dependencies.

## Run

Requires Node.js 20+.

```bash
npm test
npm run example
```

## Features

- Bounded worker concurrency
- Stable job identifiers and duplicate-ID protection
- Job states: `queued`, `running`, `retrying`, `completed`, `failed`
- Configurable maximum attempts
- Exponential retry delay
- Event observer for lifecycle visibility
- Drain and close operations
- Injectable sleep function for deterministic retry tests

## Example

```js
import { JobQueue } from "./src/job-queue.js";

const queue = new JobQueue({
  concurrency: 3,
  maxAttempts: 4,
  handler: async (payload) => processPayload(payload)
});

const id = queue.add({ orderId: "order-123" });
await queue.drain();
console.log(queue.get(id));
```

## Architecture

The queue maintains a FIFO pending array, a result map, and an active-worker counter. The pump starts jobs while capacity remains. Each job is executed asynchronously; failures are retried after an exponential delay until the attempt limit is reached.

The handler receives `(payload, context)`, where context contains the job ID and one-based attempt number. The optional observer receives lifecycle events. Observer exceptions are isolated from queue execution.

## Important limitations

- **In-memory only:** process termination loses queued and completed job records.
- **At-least-once execution:** a handler may run more than once. Handlers should be idempotent where duplicate side effects matter.
- No persistence, distributed locking, scheduling by timestamp, cancellation, priorities, or dead-letter storage.
- `close({ drain: false })` prevents new submissions but does not cancel active or pending work.

This is an educational single-process queue, not a replacement for a durable broker such as RabbitMQ, Redis-backed queues, or cloud task services.
