import { createServer } from "node:http";
import sirv from "sirv";

const prefix = new URL(process.env.PAGES_URL).pathname.replace(/\/$/, "");
const serve = sirv("out");

// Only expose the exported site under its real Pages path. An accidental
// root-relative asset request must fail here just as it would on GitHub.
createServer((request, response) => {
  if (!request.url.startsWith(prefix + "/")) return response.writeHead(404).end();
  request.url = request.url.slice(prefix.length);
  serve(request, response);
}).listen(3100, "127.0.0.1");
