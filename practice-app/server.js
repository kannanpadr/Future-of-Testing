// A tiny shop to practise on. It has no dependencies and works offline.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, 'index.html'));
const products = [
  { id: 1, name: 'Notebook', price: 120 },
  { id: 2, name: 'Pen', price: 20 },
  { id: 3, name: 'Backpack', price: 1500 },
];

http
  .createServer((req, res) => {
    if (req.url === '/api/products') {
      // The delay is deliberate: it lets you see auto-waiting at work.
      setTimeout(() => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(products));
      }, 800);
    } else if (req.url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(page);
    } else {
      res.writeHead(404);
      res.end('Not found');
    }
  })
  .listen(3000, () => console.log('Practice shop: http://localhost:3000'));
