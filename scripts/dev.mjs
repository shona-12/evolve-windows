import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { join } from "node:path";

const nextCli = join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
const server = spawn(process.execPath, [nextCli, "dev", ...process.argv.slice(2)], {
  stdio: ["inherit", "pipe", "pipe"],
  windowsHide: true,
});

let serverUrl;
let existingServerUrl;
let browserOpened = false;
let openBrowserTimer;

function openBrowser(url) {
  const parsedUrl = new URL(url);
  if (
    parsedUrl.protocol !== "http:" ||
    !["localhost", "127.0.0.1"].includes(parsedUrl.hostname)
  ) {
    console.error(`Not opening unexpected development URL: ${url}`);
    return;
  }

  browserOpened = true;
  console.log(`Opening ${parsedUrl.href} in your default browser.`);

  const opener = process.platform === "win32"
    ? spawn("rundll32.exe", ["url.dll,FileProtocolHandler", parsedUrl.href], {
        detached: true,
        stdio: "ignore",
        windowsHide: true,
      })
    : spawn(process.platform === "darwin" ? "open" : "xdg-open", [parsedUrl.href], {
        detached: true,
        stdio: "ignore",
      });

  opener.on("error", (error) => {
    console.error("Could not open the development website automatically.", error);
  });
  opener.unref();
}

for (const [stream, output] of [
  [server.stdout, process.stdout],
  [server.stderr, process.stderr],
]) {
  const lines = createInterface({ input: stream });
  lines.on("line", (line) => {
    output.write(`${line}\n`);

    const localUrlMatch = line.match(/\bLocal:\s*(https?:\/\/\S+)/);
    if (localUrlMatch) serverUrl = localUrlMatch[1];

    if (/Another next dev server is already running/i.test(line)) {
      clearTimeout(openBrowserTimer);
    }

    const existingServerMatch = line.match(
      /You can access the existing server at\s+(https?:\/\/[^\s,]+)/i,
    );
    if (existingServerMatch) {
      existingServerUrl = existingServerMatch[1];
      clearTimeout(openBrowserTimer);
      openBrowser(existingServerUrl);
    }

    if (!browserOpened && serverUrl && /\bReady in\b/i.test(line)) {
      openBrowserTimer = setTimeout(() => {
        if (server.exitCode === null && !server.killed) openBrowser(serverUrl);
      }, 3_000);
    }
  });
}

server.on("error", (error) => {
  console.error("Could not start the Next.js development server.", error);
  process.exitCode = 1;
});

server.on("exit", (code) => {
  clearTimeout(openBrowserTimer);
  if (existingServerUrl) {
    if (!browserOpened) openBrowser(existingServerUrl);
    process.exitCode = 0;
    return;
  }
  process.exitCode = code ?? 1;
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}
