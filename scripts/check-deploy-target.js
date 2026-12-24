#!/usr/bin/env node
/**
 * Check which deploy path is available right now:
 * Safari File Manager session, FTP credentials in the environment, and live site.
 */
const { execFileSync } = require('child_process');
const { loadDeployConfig } = require('./load-deploy-config');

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

async function liveOk(site) {
  const res = await fetch(site, { method: 'HEAD', redirect: 'follow' });
  return { ok: res.ok, status: res.status, lastModified: res.headers.get('last-modified') };
}

async function main() {
  const config = loadDeployConfig();
  const safariReady = safariHasFileManager(config.fileManagerUrl);
  const ftpReady = Boolean(config.ftp && config.ftp.user && config.ftp.passwordSet);
  let live = { ok: false, status: 0, lastModified: null };
  try {
    live = await liveOk(config.site);
  } catch (err) {
    live = { ok: false, status: 0, lastModified: null, error: err.message };
  }

  const method = config.method === 'auto'
    ? (safariReady ? 'safari-file-manager' : ftpReady ? 'ftp' : 'none')
    : config.method;

  console.log(`Site: ${config.site} (${live.status || 'unreachable'}${live.lastModified ? `, ${live.lastModified}` : ''})`);
  console.log(`Hosting: ${config.hostingPlanLabel} ${config.hostingId}`);
  console.log(`Remote root: ${config.remoteRoot}`);
  console.log(`Safari File Manager: ${safariReady ? 'ready' : 'not open'}`);
  console.log(`FTP ${config.ftp.host}:${config.ftp.port}: ${ftpReady ? 'credentials present' : 'set GODADDY_FTP_USER and GODADDY_FTP_PASSWORD to enable'}`);
  console.log(`Selected method: ${method}`);
  if (method === 'none') process.exitCode = 1;
}

main();
