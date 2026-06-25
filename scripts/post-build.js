const fs = require('fs');
const path = require('path');

// Only relevant for static export (GoDaddy) builds — skip on Node-server deploys.
if (!fs.existsSync(path.join(__dirname, '..', 'out'))) {
  console.log('No out/ directory (Node server build) — skipping static-export post-build step.');
  process.exit(0);
}

// Files to copy to out directory
const filesToCopy = [
  { src: '.htaccess', dest: '.htaccess' },
  { src: 'test-production-email.php', dest: 'test-email-production.php' }
];

filesToCopy.forEach(({ src, dest }) => {
  const source = path.join(__dirname, '..', src);
  const destination = path.join(__dirname, '..', 'out', dest);

  if (fs.existsSync(source)) {
    fs.copyFileSync(source, destination);
    console.log(`✓ ${src} copied to out directory as ${dest}`);
  } else {
    console.warn(`⚠ ${src} file not found`);
  }
});
