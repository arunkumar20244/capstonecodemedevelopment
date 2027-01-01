const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '..');
const distDir = path.join(appDir, 'dist');
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const file of ['server.js', 'db.js', 'package.json', 'package-lock.json']) {
  fs.copyFileSync(path.join(appDir, file), path.join(distDir, file));
}
fs.cpSync(path.join(appDir, 'public'), path.join(distDir, 'public'), { recursive: true });
console.log('Build artifact generated in dist/');
