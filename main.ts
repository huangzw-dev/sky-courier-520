// Sky Courier 520 3D — entry point.
//
// The game itself is a single self-contained index.html next to this file:
// open it in a desktop browser and it plays offline with no build step and
// no network requests. Running this file with Node 22+ starts a tiny local
// static server for convenience (and for taking screenshots):
//
//   node main.ts            # serves http://localhost:5200
//   PORT=8080 node main.ts  # custom port
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT ?? 5200);

const server = createServer(async (req, res) => {
  const path = (req.url ?? "/").split("?")[0];
  if (path !== "/" && path !== "/index.html") {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found — Sky Courier 520 3D is a single index.html.\n");
    return;
  }
  try {
    const html = await readFile(join(here, "index.html"));
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(html);
  } catch {
    res.writeHead(500, { "content-type": "text/plain" });
    res.end("index.html is missing next to main.ts.\n");
  }
});

server.listen(port, () => {
  console.log(`Sky Courier 520 3D — open http://localhost:${port} and take off!`);
});
