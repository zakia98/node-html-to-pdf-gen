import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { Worker } from "worker_threads";
import { cpus } from "os";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = new Hono();

// Worker pool configuration
const WORKER_COUNT = Math.max(2, cpus().length);
const workers: Worker[] = [];
const pendingRequests = new Map<
  string,
  { resolve: (pdf: Buffer) => void; reject: (error: Error) => void }
>();

let workerIndex = 0;

function createWorker(): Worker {
  const worker = new Worker(path.join(__dirname, "pdf-worker.js"));

  worker.on(
    "message",
    (message: { id: string; pdf: Buffer | null; error: string | null }) => {
      const pending = pendingRequests.get(message.id);
      if (pending) {
        pendingRequests.delete(message.id);
        if (message.error) {
          pending.reject(new Error(message.error));
        } else if (message.pdf) {
          pending.resolve(Buffer.from(message.pdf));
        }
      }
    },
  );

  worker.on("error", (error) => {
    console.error("Worker error:", error);
  });

  worker.on("exit", (code) => {
    if (code !== 0) {
      console.error(`Worker exited with code ${code}`);
      // Replace the dead worker
      const index = workers.indexOf(worker);
      if (index !== -1) {
        workers[index] = createWorker();
      }
    }
  });

  return worker;
}

// Initialize worker pool
for (let i = 0; i < WORKER_COUNT; i++) {
  workers.push(createWorker());
}

function generatePdf(html: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    pendingRequests.set(id, { resolve, reject });

    // Round-robin worker selection
    const worker = workers[workerIndex];
    workerIndex = (workerIndex + 1) % workers.length;

    worker.postMessage({ id, html });
  });
}

app.post("/html-to-pdf", async (c) => {
  const body = await c.req.json();

  try {
    const pdf = await generatePdf(body.html);

    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
      },
    });
  } catch (error) {
    return c.json(
      {
        error: error instanceof Error ? error.message : "PDF generation failed",
      },
      500,
    );
  }
});

const port = parseInt(process.env.PORT || "3000", 10);

serve({
  fetch: app.fetch,
  port,
});

console.log(`Server running on port ${port} with ${WORKER_COUNT} workers`);

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("Shutting down workers...");
  workers.forEach((worker) => worker.terminate());
  process.exit(0);
});

process.on("SIGINT", () => {
  console.log("Shutting down workers...");
  workers.forEach((worker) => worker.terminate());
  process.exit(0);
});
