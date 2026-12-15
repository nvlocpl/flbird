const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'www');
const ITEMS = ['index.html', 'manifest.webmanifest', 'css', 'js', 'assets'];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const item of ITEMS) {
  const src = path.join(ROOT, item);
  const dst = path.join(OUT, item);
  if (!fs.existsSync(src)) continue;
  fs.cpSync(src, dst, { recursive: true });
}

console.log('Prepared web bundle in www/');
