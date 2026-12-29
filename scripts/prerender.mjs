import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const serverEntry = path.join(distDir, 'server', 'entry-server.js');
const indexPath = path.join(distDir, 'index.html');

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();
const html = await fs.readFile(indexPath, 'utf8');
const prerendered = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

await fs.writeFile(indexPath, prerendered, 'utf8');
await fs.rm(path.join(distDir, 'server'), { recursive: true, force: true });
console.log('Prerendered dist/index.html:', prerendered.length, 'bytes');
