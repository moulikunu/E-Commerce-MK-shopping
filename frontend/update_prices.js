const fs = require('fs');
const filePath = 'd:/Coding Files/Project/e-commerece-website-main/e-commerece-website-main/src/data/products.ts';
const content = fs.readFileSync(filePath, 'utf8');
const newContent = content
  .replace(/price:\s*([\d.]+)/g, (match, p1) => `price: ${Math.round(parseFloat(p1) * 83)}`)
  .replace(/originalPrice:\s*([\d.]+)/g, (match, p1) => `originalPrice: ${Math.round(parseFloat(p1) * 83)}`);
fs.writeFileSync(filePath, newContent);
console.log('Prices updated successfully!');
