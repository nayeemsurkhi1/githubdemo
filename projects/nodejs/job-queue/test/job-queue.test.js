import test from "node:test";
import assert from "node:assert/strict";
import { JobQueue } from "../src/job-queue.js";

const immediateSleep = async () => {};

test("processes jobs and records their results", async () => {
  const queue = new JobQueue({
    handler: async (value) => value * 2,
    sleep: immediateSleep
  });
  const id = queue.add(21);
  await queue.drain();
  assert.equal(queue.get(id).status, "completed");
  assert.equal(queue.get(id).result, 42);
  assert.equal(queue.get(id).attempts, 1);
});

test("limits the number of concurrent handlers", async () => {
  let active = 0;
  let maximum = 0;
  const queue = new JobQueue({
    concurrency: 2,
    handler: async (value) => {
      active += 1;
      maximum = Math.max(maximum, active);
      await new Promise((resolve) => setTimeout(resolve, 5));
      active -= 1;
      return value;
    },
    sleep: immediateSleep
  });

  for (let i = 0; i < 8; i += 1) queue.add(i);
  await queue.drain();
  assert.equal(maximum, 2);
  assert.equal(queue.list().filter((job) => job.status === "completed").length, 8);
});

test("retries a failed job and eventually completes it", async () => {
  let calls = 0;
  const delays = [];
  const queue = new JobQueue({
    maxAttempts: 3,
    baseRetryDelayMs: 10,
    sleep: async (ms) => delays.push(ms),
    handler: async () => {
      calls += 1;
      if (calls < 3) throw new Error("temporary");
      return "ok";
    }
  });

  const id = queue.add("payload");
  await queue.drain();
  assert.equal(queue.get(id).status, "completed");
  assert.equal(queue.get(id).attempts, 3);
  assert.deepEqual(delays, [10, 20]);
});

test("marks a job failed after exhausting attempts", async () => {
  const queue = new JobQueue({
    maxAttempts: 2,
    sleep: immediateSleep,
    handler: async () => { throw new Error("permanent"); }
  });

  const id = queue.add("bad");
  await queue.drain();
  assert.equal(queue.get(id).status, "failed");
  assert.equal(queue.get(id).attempts, 2);
  assert.equal(queue.get(id).error, "permanent");
});

test("rejects invalid configuration and duplicate identifiers", () => {
  assert.throws(() => new JobQueue({ concurrency: 0, handler() {} }), TypeError);
  assert.throws(() => new JobQueue({ handler: null }), TypeError);
  const queue = new JobQueue({ handler: async () => {}, sleep: immediateSleep });
  queue.add("first", { id: "fixed" });
  assert.throws(() => queue.add("second", { id: "fixed" }), /Duplicate job id/);
});

test("rejects new jobs after close", async () => {
  const queue = new JobQueue({ handler: async () => {}, sleep: immediateSleep });
  await queue.close();
  assert.throws(() => queue.add("late"), /Queue is closed/);
});

test("observer exceptions do not interrupt job execution", async () => {
  const queue = new JobQueue({
    handler: async () => "done",
    onEvent: () => { throw new Error("observer failure"); },
    sleep: immediateSleep
  });
  const id = queue.add("value");
  await queue.drain();
  assert.equal(queue.get(id).result, "done");
});
