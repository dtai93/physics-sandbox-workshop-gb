import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('./game', import.meta.url)));
const port = Number(process.argv[2]) || 8080;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };

createServer((request, response) => {
  const path = resolve(join(root, decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)));
  if (path !== root && !path.startsWith(root + sep)) {
    response.writeHead(403).end();
    return;
  }
  try {
    const size = statSync(path).size;
    response.writeHead(200, {
      'content-type': types[extname(path) as keyof typeof types] ?? 'application/octet-stream',
      'content-length': size,
    });
    createReadStream(path).pipe(response);
  } catch {
    response.writeHead(404).end('not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`Rivet Ravine: http://localhost:${port}`));
