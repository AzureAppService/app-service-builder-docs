const { join } = require("node:path");
const { readFileSync } = require("node:fs");
const { createServer } = require("node:http");
const sirv = require("sirv");

const site = join(__dirname, "../build");
const serve = sirv(site, { etag: true });
const notFound = readFileSync(join(site, "404.html"));
const port = Number(process.env.PORT ?? 8080);
const host = process.env.HOST ?? "0.0.0.0";

createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  if (req.url === "/health") {
    res
      .writeHead(200, { "Content-Type": "text/plain; charset=utf-8" })
      .end("OK");
    return;
  }
  serve(req, res, () => {
    res
      .writeHead(404, { "Content-Type": "text/html; charset=utf-8" })
      .end(notFound);
  });
}).listen(port, host, () =>
  console.log(`Fieldnotes listening on ${host}:${port}`),
);
