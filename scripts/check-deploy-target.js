#!/usr/bin/env node
/**
 * Check which deploy path is available right now:
 * saved FTPS login, Safari File Manager session, and live site.
 */
const { execFileSync } = require('child_process');
const { loadDeployConfig, secretsPath } = require('./load-deploy-config');
const fs = require('fs');

function safariHasFileManager(fileManagerUrl) {
  try {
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
    return raw.split('\n').some((url) => url.includes(fileManagerUrl) || (url.includes('/web-hosting/') && url.includes('/files')));
  } catch {
    return false;
  }
}

function ftpLoginOk() {
  try {
    const out = execFileSync('python3', ['scripts/deploy-godaddy-ftp.py', '--check'], {
      encoding: 'utf8',
      cwd: require('path').join(__dirname, '..'),
    });
    process.stdout.write(out);
    return true;
  } catch (err) {
    const detail = (err.stdout || '') + (err.stderr || err.message);
    console.log(detail.trim());
    return false;
  }
}

async function liveOk(site) {
  const res = await fetch(site, { method: 'HEAD', redirect: 'follow' });
  return { ok: res.ok, status: res.status, lastModified: res.headers.get('last-modified') };
}

async function main() {
  const config = loadDeployConfig();
  const safariReady = safariHasFileManager(config.fileManagerUrl);
  const ftpReady = Boolean(config.ftp && config.ftp.user && config.ftp.passwordSet);
  const secretsSaved = fs.existsSync(secretsPath);
  let live = { ok: false, status: 0, lastModified: null };
  try {
    live = await liveOk(config.site);
  } catch (err) {
    live = { ok: false, status: 0, lastModified: null, error: err.message };
  }

  const ftpLoggedIn = ftpReady ? ftpLoginOk() : false;
  const method = config.method === 'auto'
    ? (ftpLoggedIn ? 'ftp' : safariReady ? 'safari-file-manager' : 'none')
    : config.method;

  console.log(`Site: ${config.site} (${live.status || 'unreachable'}${live.lastModified ? `, ${live.lastModified}` : ''})`);
  console.log(`Hosting: ${config.hostingPlanLabel} ${config.hostingId}`);
  console.log(`Remote root: ${config.remoteRoot}`);
  console.log(`Saved FTP secrets: ${secretsSaved ? 'yes' : 'no'}`);
  console.log(`FTP ${config.ftp.host}:${config.ftp.port}: ${ftpLoggedIn ? 'login ok, OTP not required' : ftpReady ? 'login failed' : 'saved login missing'}`);
  console.log(`Safari File Manager: ${safariReady ? 'ready' : 'not open'}`);
  console.log(`Selected method: ${method}`);
  if (method === 'none') process.exitCode = 1;
}

main();
