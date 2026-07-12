'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');

global.window = {};
require(path.join(root, 'data.js'));
const data = global.window.PB_DATA;
const errors = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

assert(data && Array.isArray(data.products), 'Product catalog is missing.');
assert(Array.isArray(data.categories) && data.categories.length >= 5, 'Expected at least five categories.');
assert(Array.isArray(data.guides) && data.guides.length >= 5, 'Expected at least five learning guides.');

const ids = new Set();
for (const product of data.products || []) {
  assert(product.id && !ids.has(product.id), `Duplicate or missing product id: ${product.id}`);
  ids.add(product.id);
  for (const field of ['name', 'brand', 'category', 'type', 'description', 'use']) {
    assert(Boolean(product[field]), `${product.id}: missing ${field}`);
  }
  assert(Number.isFinite(product.price) && product.price > 0, `${product.id}: invalid price`);
  assert(Number.isFinite(product.quality) && product.quality >= 0 && product.quality <= 100, `${product.id}: invalid quality score`);
  assert(Number.isFinite(product.value) && product.value >= 0 && product.value <= 100, `${product.id}: invalid value score`);
  assert(Array.isArray(product.stores) && product.stores.length > 0, `${product.id}: missing stores`);
  assert(data.categories.some(category => category.id === product.category), `${product.id}: unknown category ${product.category}`);
}

const requiredFiles = [
  'index.html', 'styles.css', 'app.js', 'data.js', 'manifest.webmanifest', 'service-worker.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/maskable-512.png'
];
for (const file of requiredFiles) assert(fs.existsSync(path.join(root, file)), `Missing required file: ${file}`);

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
assert(manifest.name === 'Phactory Beauty', 'Manifest app name is incorrect.');
assert(manifest.start_url === './', 'Manifest start_url should remain GitHub Pages safe.');

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const reference of ['./styles.css', './data.js', './app.js', './manifest.webmanifest']) {
  assert(html.includes(reference), `index.html is missing ${reference}`);
}

if (errors.length) {
  console.error(`Validation failed with ${errors.length} issue(s):`);
  errors.forEach(error => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Validation passed: ${data.products.length} products, ${data.categories.length} categories, ${data.guides.length} guides.`);
