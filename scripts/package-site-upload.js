#!/usr/bin/env node
/**
 * Package a static export for GoDaddy without mail files.
 * Reads the dynamic deploy config and writes homemine-site-upload.zip.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { root, loadDeployConfig } = require('./load-deploy-config');

const config = loadDeployConfig();
const outDir = path.join(root, 'out');
const zipPath = path.join(root, 'homemine-site-upload.zip');

if (!fs.existsSync(outDir)) {
  console.error('out/ is missing. Run the static build first.');
  process.exit(1);
}

const exclude = new Set(config.excludeFromUpload || []);
const stage = path.join(root, '.deploy-stage');
fs.rmSync(stage, { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });

function copyDir(src, dest) {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (exclude.has(entry.name)) continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(to, { recursive: true });
      copyDir(from, to);
    } else if (entry.isFile()) {
      fs.copyFileSync(from, to);
    }
  }
}

copyDir(outDir, stage);
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
execFileSync('zip', ['-qry', zipPath, '.'], { cwd: stage });
fs.rmSync(stage, { recursive: true, force: true });

const sizeMb = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(1);
console.log(`Packed site upload: ${zipPath} (${sizeMb} MB)`);
console.log(`Upload into ${config.remoteRoot}`);
console.log(`Keep on server: ${(config.preserveOnServer || []).join(', ')}`);
console.log(`File Manager: ${config.fileManagerUrl}`);
console.log('OTP-free upload: npm run deploy:ftp');

