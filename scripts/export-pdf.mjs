import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, "public", "resume.pdf");
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error(
    "未找到 Chrome/Chromium，请通过 CHROME_PATH 环境变量指定可执行文件路径。"
  );
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // ignore until ready
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`等待本地服务就绪超时: ${url}`);
}

async function main() {
  const chrome = findChrome();
  const targetUrl = process.env.RESUME_URL;
  let server = null;
  let url = targetUrl;

  if (!url) {
    const port = process.env.PDF_PORT || "3099";
    url = `http://127.0.0.1:${port}/`;
    const nextBin = path.join(ROOT, "node_modules", ".bin", "next");
    server = spawn(nextBin, ["dev", "-p", port, "-H", "127.0.0.1"], {
      cwd: ROOT,
      stdio: "ignore",
    });
    await waitForServer(url);
  }

  try {
    fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
    execFileSync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        "--virtual-time-budget=5000",
        `--print-to-pdf=${OUTPUT}`,
        url,
      ],
      { stdio: "inherit" }
    );
    const sizeKB = (fs.statSync(OUTPUT).size / 1024).toFixed(1);
    console.log(`已生成简历 PDF: ${OUTPUT} (${sizeKB} KB)`);
  } finally {
    if (server) {
      server.kill("SIGTERM");
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
