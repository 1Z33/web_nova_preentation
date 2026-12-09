import fs from 'node:fs';
import path from 'node:path';

const pages = ['index.html', 'showroom.html', 'dashboard.html'];
const requiredScripts = [
  'assets/js/main.js',
  'assets/js/cinematic.js',
  'assets/js/hero-3d.js',
  'assets/js/showroom.js',
  'assets/js/dashboard.js',
  'assets/js/whatsapp.js',
  'assets/js/marketing-experience.js'
];
const errors = [];

for (const page of pages) {
  if (!fs.existsSync(page)) {
    errors.push('Missing page: ' + page);
    continue;
  }
  const html = fs.readFileSync(page, 'utf8');
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|#|javascript:)/i.test(target)) continue;
    const local = target.split('#')[0].split('?')[0];
    if (local && !fs.existsSync(path.join('.', local))) {
      errors.push(page + ' -> missing ' + local);
    }
  }
}

for (const file of requiredScripts) {
  if (!fs.existsSync(file)) errors.push('Missing script: ' + file);
}

const home = fs.readFileSync('index.html', 'utf8');
const marketingCss = 'assets/css/marketing-experience.css';
if (!fs.existsSync(marketingCss)) errors.push('Missing immersive marketing stylesheet.');
if (!home.includes('id="project-form"')) errors.push('Homepage is missing the project intake form.');
if (!home.includes('assets/css/contact-form.css')) errors.push('Homepage is missing the project form stylesheet.');
if (!home.includes('class="cinematic-journey"')) errors.push('Homepage is missing the immersive scroll chapter.');
if (!home.includes('class="journey-visual"')) errors.push('Homepage is missing the cinematic visual stage.');
if ((home.match(/class="journey-shot(?: journey-[a-z-]+)?(?: is-active)?"/g) || []).length !== 7) errors.push('Cinematic visual stage must contain seven scenes.');
if ((home.match(/class="journey-chapter(?: is-active)?"/g) || []).length !== 7) errors.push('Immersive journey must contain seven narrative chapters.');
for (const id of ['merchant-lab','merchant-name','merchant-sector','merchant-photo','sim-visitors','sim-conversion','sim-basket','sim-revenue','preview-store']) { if (!home.includes('id="' + id + '"')) errors.push('Homepage is missing #' + id + '.'); }
if (!home.includes('assets/css/marketing-experience.css')) errors.push('Homepage is missing the marketing experience stylesheet.');
if (!home.includes('assets/js/marketing-experience.js')) errors.push('Homepage is missing the marketing experience script.');
const showroomScript = fs.readFileSync('assets/js/showroom.js', 'utf8');
const showroomPhotos = showroomScript.split('photo:"https://images.unsplash.com').length - 1;
if (showroomPhotos < 8) errors.push('Showroom catalogue must keep real product photography for all demo products.');

const homepagePhotos = (home.match(/<img[^>]+images\.unsplash\.com/g) || []).length;
if (homepagePhotos < 3) errors.push('Homepage must show real product photographs in its demo catalogue.');


const dashboard = fs.readFileSync('dashboard.html', 'utf8');
for (const id of ['order-filter', 'export-orders', 'orders-body']) {
  if (!dashboard.includes('id="' + id + '"')) errors.push('Dashboard is missing #' + id + '.');
}
if (!dashboard.includes('class="merchant-products"')) errors.push('Dashboard is missing the demo product catalogue.');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Static site checks passed: pages, local assets, project form and merchant controls exist.');
