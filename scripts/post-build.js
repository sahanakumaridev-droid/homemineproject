const fs = require('fs');
const path = require('path');

// Copy .htaccess to out directory
const source = path.join(__dirname, '..', '.htaccess');
const destination = path.join(__dirname, '..', 'out', '.htaccess');

if (fs.existsSync(source)) {
  fs.copyFileSync(source, destination);
  console.log('✓ .htaccess copied to out directory');
} else {
  console.warn('⚠ .htaccess file not found');
}
