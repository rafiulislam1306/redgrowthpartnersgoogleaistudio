// Copies ONLY public site files into dist/ — repo source files
// (server.js, package.json, scripts/, etc.) are never deployed.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
const files = [
  'index.html', 'privacy.html', 'terms.html', '404.html',
  '_headers', 'robots.txt', 'sitemap.xml',
  'favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'og-image.png',
  'assets/css/style.css', 'assets/js/main.js',
];
for (const f of files) {
  const dest = path.join(dist, f);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(root, f), dest);
}
fs.cpSync(path.join(root, 'public'), path.join(dist, 'public'), { recursive: true });
console.log('dist/ built with', files.length, 'files + public/');
