#!/usr/bin/env node
/**
 * Refresh deploy/godaddy.local.json from the signed-in Safari GoDaddy session.
 * Reads tab URLs only. Does not read cookies, passwords, or page form fields.
 */
const fs = require('fs');
const { execFileSync } = require('child_process');
const {
  committedPath,
  localPath,
  loadDeployConfig,
  hostingUrls,
  publicConfig,
} = require('./load-deploy-config');

function safariTabs() {
  const script = `
tell application "Safari"
  set out to ""
  repeat with w in windows
    repeat with t in tabs of w
      set out to out & (URL of t) & linefeed
    end repeat
  end repeat
  return out
end tell
`;
  const raw = execFileSync('osascript', ['-e', script], { encoding: 'utf8' });
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function findHosting(tabs) {
  const re = /https:\/\/host\.godaddy\.com\/web-hosting\/([0-9a-f-]{36})(?:\/([a-z0-9-]+))?/i;
  const matches = [];
  for (const url of tabs) {
    const m = url.match(re);
    if (m) matches.push({ url, hostingId: m[1], section: m[2] || '' });
  }
  const fileManager = matches.find((item) => item.section === 'files');
  return fileManager || matches[0] || null;
}

function main() {
  const tabs = safariTabs();
  const found = findHosting(tabs);
  if (!found) {
    console.error('No signed-in GoDaddy hosting tab found in Safari.');
    console.error('Open File Manager for the hosting plan, then run this again.');
    process.exit(1);
  }

  const current = JSON.parse(fs.readFileSync(committedPath, 'utf8'));
  const urls = hostingUrls(found.hostingId);
  const local = fs.existsSync(localPath) ? JSON.parse(fs.readFileSync(localPath, 'utf8')) : {};
  const nextLocal = {
    ...local,
    hostingId: found.hostingId,
    hostingPlanLabel: current.hostingPlanLabel,
    ...urls,
    discoveredAt: new Date().toISOString(),
    discoveredFrom: found.url,
  };
  fs.writeFileSync(localPath, `${JSON.stringify(nextLocal, null, 2)}\n`);

  if (current.hostingId !== found.hostingId) {
    const nextCommitted = { ...current, hostingId: found.hostingId, ...urls };
    fs.writeFileSync(committedPath, `${JSON.stringify(nextCommitted, null, 2)}\n`);
  }

  const loaded = loadDeployConfig();
  console.log(`Updated local deploy config from Safari: ${found.url}`);
  console.log(`File Manager: ${loaded.fileManagerUrl}`);
  console.log(`Remote root: ${loaded.remoteRoot}`);
  console.log(`FTP host: ${loaded.ftp && loaded.ftp.host} (login stays in deploy/godaddy.secrets.json)`);
  if (process.argv.includes('--print')) {
    process.stdout.write(`${JSON.stringify(publicConfig(loaded), null, 2)}\n`);
  }
}

main();
