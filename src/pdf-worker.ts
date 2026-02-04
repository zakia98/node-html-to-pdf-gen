import { parentPort } from "worker_threads";
import { chromium } from "playwright";

type Browser = Awaited<ReturnType<typeof chromium.launch>>;

let browserInstance: Browser | null = null;

async function getBrowser(): Promise<Browser> {
  if (!browserInstance) {
    browserInstance = await chromium.launch();
  }
  return browserInstance;
}

async function generatePdf(html: string): Promise<Buffer> {
  const browser = await getBrowser();
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    await page.setContent(html);
    const pdf = await page.pdf();
    return Buffer.from(pdf);
  } finally {
    await page.close();
    await context.close();
  }
}

parentPort?.on("message", async (message: { id: string; html: string }) => {
  try {
    const pdf = await generatePdf(message.html);
    parentPort?.postMessage({ id: message.id, pdf, error: null });
  } catch (error) {
    parentPort?.postMessage({
      id: message.id,
      pdf: null,
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

// Handle graceful shutdown
process.on("SIGTERM", async () => {
  if (browserInstance) {
    await browserInstance.close();
  }
  process.exit(0);
});
