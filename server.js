import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { cwd } from "node:process";
import { readFile } from "node:fs/promises";

const PORT = 5500;
const ROOT = cwd();

const contentTypes = {
    ".css": "text/css",
    ".html": "text/html",
    ".js": "text/javascript",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".svg": "image/svg+xml"
};

createServer(async (request, response) => {
    const route = decodeURIComponent(request.url.split("?")[0]);
    const relativePath = route === "/" ? "index.html" : route.slice(1);
    const filePath = normalize(join(ROOT, relativePath));

    if (!filePath.startsWith(ROOT)) {
        response.writeHead(403);
        response.end("Forbidden");
        return;
    }

    try {
        const file = await readFile(filePath);
        response.writeHead(200, {
            "Content-Type": contentTypes[extname(filePath)] || "text/plain"
        });
        response.end(file);
    } catch {
        response.writeHead(404);
        response.end("Not found");
    }
}).listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
