// Gravity Yard — make.fun entry point (Node 22, no dependencies).
// Serves the static game in ./game over HTTP so it can be played in a
// desktop browser. The game itself is fully offline: game/index.html
// loads no network resources at runtime.
// Run:  node main.ts        (then open the printed URL)
// Env:  PORT (default 4173)
import http from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "game");
const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
};

const server = http.createServer(async (req, res) => {
  try {
    if (req.url === "/healthz") {
      res.writeHead(200, { "content-type": "text/plain" });
      res.end("ok");
      return;
    }
    let path = decodeURIComponent(new URL(req.url || "/", "http://x").pathname);
    if (path === "/") path = "/index.html";
    const file = join(root, normalize(path).replace(/^(\.\.[/\\])+/, ""));
    if (!file.startsWith(root)) {
      res.writeHead(403);
      res.end("forbidden");
      return;
    }
    const data = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  }
});

const port = Number(process.env.PORT || 4173);
server.listen(port, () => {
  console.log(`Gravity Yard running at http://localhost:${port}/`);
  const envUrl = process.env.MAKEFUN_ENV_URL;
  if (envUrl) {
    fetch(`${envUrl}/register`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ port }),
    }).catch(() => undefined);
  }
});
