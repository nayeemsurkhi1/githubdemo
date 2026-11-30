/**
 * A small in-memory job queue.
 *
 * Guarantees are process-local only: jobs are lost if the process exits.
 * Jobs are retried with exponential backoff and run with bounded concurrency.
 */

export class JobQueue {
  constructor({
    concurrency = 1,
    maxAttempts = 3,
    baseRetryDelayMs = 25,
    handler,
    onEvent = () => {},
    sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  } = {}) {
    if (!Number.isInteger(concurrency) || concurrency < 1) {
      throw new TypeError("concurrency must be a positive integer");
    }
    if (!Number.isInteger(maxAttempts) || maxAttempts < 1) {
      throw new TypeError("maxAttempts must be a positive integer");
    }
    if (!Number.isFinite(baseRetryDelayMs) || baseRetryDelayMs < 0) {
      throw new TypeError("baseRetryDelayMs must be a non-negative number");
    }
    if (typeof handler !== "function") {
      throw new TypeError("handler must be a function");
    }

    this.concurrency = concurrency;
    this.maxAttempts = maxAttempts;
    this.baseRetryDelayMs = baseRetryDelayMs;
    this.handler = handler;
    this.onEvent = onEvent;
    this.sleep = sleep;
    this.pending = [];
    this.results = new Map();
    this.activeCount = 0;
    this.nextId = 1;
    this.running = false;
    this.closed = false;
    this.waiters = [];
  }

  add(payload, { id } = {}) {
    if (this.closed) throw new Error("Queue is closed");
    const jobId = id ?? String(this.nextId++);
    if (this.results.has(jobId) || this.pending.some((job) => job.id === jobId)) {
      throw new Error(`Duplicate job id: ${jobId}`);
    }

    const job = {
      id: jobId,
      payload,
      attempts: 0,
      status: "queued",
      result: undefined,
      error: undefined
    };

    this.pending.push(job);
    this.results.set(jobId, job);
    this.emit("queued", job);
    this.kick();
    return jobId;
  }

  get(id) {
    const job = this.results.get(id);
    return job ? { ...job } : undefined;
  }

  list() {
    return [...this.results.values()].map((job) => ({ ...job }));
  }

  async drain() {
    if (!this.running && this.pending.length === 0 && this.activeCount === 0) return;
    return new Promise((resolve) => this.waiters.push(resolve));
  }

  async close({ drain = true } = {}) {
    this.closed = true;
    if (drain) await this.drain();
  }

  kick() {
    if (this.running) return;
    this.running = true;
    queueMicrotask(() => this.pump());
  }

  async pump() {
    while (this.activeCount < this.concurrency && this.pending.length > 0) {
      const job = this.pending.shift();
      this.activeCount += 1;
      this.execute(job);
    }

    this.running = false;
    this.resolveWaitersIfIdle();
  }

  async execute(job) {
    job.status = "running";
    job.attempts += 1;
    this.emit("started", job);

    try {
      job.result = await this.handler(job.payload, {
        id: job.id,
        attempt: job.attempts
      });
      job.status = "completed";
      this.emit("completed", job);
    } catch (error) {
      job.error = error instanceof Error ? error.message : String(error);

      if (job.attempts < this.maxAttempts) {
        job.status = "retrying";
        this.emit("retrying", job);
        const delay = this.baseRetryDelayMs * (2 ** (job.attempts - 1));
        await this.sleep(delay);
        job.status = "queued";
        this.pending.push(job);
      } else {
        job.status = "failed";
        this.emit("failed", job);
      }
    } finally {
      this.activeCount -= 1;
      this.kick();
      this.resolveWaitersIfIdle();
    }
  }

  emit(type, job) {
    try {
      this.onEvent({ type, job: { ...job } });
    } catch {
      // Observer failures must not break queue execution.
    }
  }

  resolveWaitersIfIdle() {
    if (this.running || this.pending.length > 0 || this.activeCount > 0) return;
    const waiters = this.waiters.splice(0);
    for (const resolve of waiters) resolve();
  }
}
