// Zero-dependency static server for the game/ folder. Run: node serve.ts
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml" };
createServer(async (req, res) => {
  const path = (req.url === "/" ? "/index.html" : req.url.split("?")[0]);
  try { const data = await readFile(join("game", path)); res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" }); res.end(data); }
  catch { res.writeHead(404); res.end("not found"); }
}).listen(8080, () => console.log("FROSTLINE at http://localhost:8080"));
