
const fs = require('fs');

// Create
fs.writeFileSync('demo.txt', 'Hello Node.js');

// Read
console.log('Read:', fs.readFileSync('demo.txt', 'utf8'));

// Update
fs.appendFileSync('demo.txt', ' Welcome!');

// Read Updated Data
console.log('Updated:', fs.readFileSync('demo.txt', 'utf8'));

// Delete
fs.unlinkSync('demo.txt');

console.log('File deleted successfully!');
