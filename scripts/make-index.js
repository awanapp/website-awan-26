// Post-build: ensure a conventional index.html exists for static hosting.
// Angular emits index.csr.html when SSR/prerender isn't producing index.html.
const { copyFileSync, existsSync, readFileSync, writeFileSync } = require('fs');
const { join } = require('path');

const browserDir = join(__dirname, '..', 'dist', 'awan', 'browser');
const csr = join(browserDir, 'index.csr.html');
const html = join(browserDir, 'index.html');

if (existsSync(html)) {
  console.log('[post-build] index.html already exists');
  process.exit(0);
}
if (!existsSync(csr)) {
  console.error('[post-build] neither index.html nor index.csr.html found in', browserDir);
  process.exit(1);
}
copyFileSync(csr, html);
console.log('[post-build] created index.html from index.csr.html');

// Also make sure server/index.server.html isn't mistaken for an entry; nothing else to do.
void readFileSync;
void writeFileSync;