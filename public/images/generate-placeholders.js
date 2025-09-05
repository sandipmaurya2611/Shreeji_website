// This script generates placeholder images for services
const fs = require('fs');
const { createCanvas } = require('canvas');

const services = [
  { name: 'export', count: 3 },
  { name: 'electrical', count: 3 },
  { name: 'construction', count: 3 },
];

const width = 800;
const height = 600;

if (!fs.existsSync('src/assets')) {
  fs.mkdirSync('src/assets', { recursive: true });
}

services.forEach(service => {
  for (let i = 1; i <= service.count; i++) {
    const canvas = createCanvas(width, height);
    const context = canvas.getContext('2d');
    
    // Fill background
    context.fillStyle = '#f0f0f0';
    context.fillRect(0, 0, width, height);
    
    // Add text
    context.fillStyle = '#666';
    context.font = '30px Arial';
    context.textAlign = 'center';
    context.fillText(`${service.name.toUpperCase()} IMAGE ${i}`, width / 2, height / 2);
    
    // Save to file
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(`src/assets/${service.name}${i}.jpg`, buffer);
  }
});

console.log('Generated placeholder images in src/assets/');
