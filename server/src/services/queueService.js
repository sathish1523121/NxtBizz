import { Queue, Worker } from 'bullmq';
import IORedis from 'ioredis';

let queue;

export function initializeQueue() {
  if (!process.env.REDIS_URL) {
    console.warn('NxtBiz Redis is unavailable; agent orchestration uses synchronous fallback.');
    return null;
  }
  const connection = new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null });
  queue = new Queue('agent-orchestration', { connection, defaultJobOptions: { attempts: 3, backoff: { type: 'exponential', delay: 1000 }, removeOnComplete: 100, removeOnFail: 100 } });
  return { queue, connection };
}

export async function enqueueOrRun(payload, run) {
  if (!queue) return run(payload);
  const job = await queue.add('orchestrate', payload);
  return { mode: 'queued', jobId: job.id };
}

export function createWorker(connection, handler) {
  if (!connection) return null;
  return new Worker('agent-orchestration', (job) => handler(job.data), { connection, concurrency: 4 });
}
