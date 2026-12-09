import fs from 'node:fs';
import path from 'node:path';
const pages = ['index.html', 'showroom.html', 'dashboard.html'];
const errors = [];
for (const page of pages) {
  if (!fs.existsSync(page)) { errors.push('Missing page: ' + page); continue; }
  const html = fs.readFileSync(page, 'utf8');
  for (const match of html.matchAll(/(?:src|href)=\"([^\"]+)\"/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|#|javascript:)/i.test(target)) continue;
    const local = target.split('#')[0].split('?')[0];
    if (local && !fs.existsSync(path.join('.', local))) errors.push(page + ' -> missing ' + local);
  }
}
for (const file of ['assets/js/main.js', 'assets/js/showroom.js', 'assets/js/dashboard.js']) {
  if (!fs.existsSync(file)) errors.push('Missing script: ' + file);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Static site checks passed: pages and local asset references exist.');
