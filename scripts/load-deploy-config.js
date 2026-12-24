#!/usr/bin/env node
/**
 * Load the dynamic GoDaddy deploy config.
 *
 * Merge order:
 *   1. deploy/godaddy.json
 *   2. deploy/godaddy.local.json (machine-only, gitignored)
 *   3. deploy/godaddy.secrets.json (machine-only FTP login, gitignored)
 *   4. environment overrides
 *
 * Passwords stay in the secrets file or environment and are never printed.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const committedPath = path.join(root, 'deploy', 'godaddy.json');
const localPath = path.join(root, 'deploy', 'godaddy.local.json');
const secretsPath = path.join(root, 'deploy', 'godaddy.secrets.json');

function readJson(file) {
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function merge(base, extra) {
  if (!isPlainObject(base) || !isPlainObject(extra)) {
    return extra === undefined ? base : extra;
  }
  const out = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    out[key] = isPlainObject(value) && isPlainObject(base[key]) ? merge(base[key], value) : value;
  }
  return out;
}

function hostingUrls(hostingId) {
  const base = `https://host.godaddy.com/web-hosting/${hostingId}`;
  return {
    dashboardUrl: base,
    fileManagerUrl: `${base}/files`,
    ftpUrl: `${base}/ftp?site=bootypal.com`,
    toolsUrl: `${base}/tools`,
  };
}

function applySecrets(config) {
  const next = merge({}, config);
  const secrets = readJson(secretsPath) || {};
  const ftp = { ...(next.ftp || {}) };
  if (secrets.ftpHost) ftp.host = secrets.ftpHost;
  if (secrets.ftpPort) ftp.port = secrets.ftpPort;
  if (secrets.ftpUser) ftp.savedUser = secrets.ftpUser;
  if (secrets.ftpPassword) ftp.savedPassword = secrets.ftpPassword;
  next.ftp = ftp;
  return next;
}

function applyEnv(config) {
  const next = merge({}, config);
  const hostingId = process.env.GODADDY_HOSTING_ID || next.hostingId;
  if (hostingId) {
    next.hostingId = hostingId;
    Object.assign(next, hostingUrls(hostingId));
  }
  if (process.env.GODADDY_REMOTE_ROOT) {
    next.remoteRoot = process.env.GODADDY_REMOTE_ROOT;
    next.ftp = { ...(next.ftp || {}), remoteRoot: process.env.GODADDY_REMOTE_ROOT };
  }
  if (process.env.GODADDY_FTP_HOST) {
    next.ftp = { ...(next.ftp || {}), host: process.env.GODADDY_FTP_HOST };
  }
  if (process.env.GODADDY_SITE_URL) next.site = process.env.GODADDY_SITE_URL;
  if (process.env.GODADDY_DEPLOY_METHOD) next.method = process.env.GODADDY_DEPLOY_METHOD;

  const ftp = { ...(next.ftp || {}) };
  const userEnv = ftp.userEnv || 'GODADDY_FTP_USER';
  const passwordEnv = ftp.passwordEnv || 'GODADDY_FTP_PASSWORD';
  ftp.user = process.env[userEnv] || ftp.savedUser || '';
  ftp.password = process.env[passwordEnv] || ftp.savedPassword || '';
  ftp.passwordSet = Boolean(ftp.password);
  delete ftp.savedUser;
  delete ftp.savedPassword;
  next.ftp = ftp;
  return next;
}

function loadDeployConfig() {
  const committed = readJson(committedPath);
  if (!committed) {
    throw new Error(`Missing ${path.relative(root, committedPath)}`);
  }
  const local = readJson(localPath) || {};
  return applyEnv(applySecrets(merge(committed, local)));
}

function publicConfig(config) {
  const copy = JSON.parse(JSON.stringify(config));
  if (copy.ftp) {
    delete copy.ftp.password;
    copy.ftp.passwordSet = Boolean(config.ftp && config.ftp.passwordSet);
    if (copy.ftp.user) copy.ftp.user = '(set)';
  }
  return copy;
}

module.exports = {
  root,
  committedPath,
  localPath,
  secretsPath,
  loadDeployConfig,
  publicConfig,
  hostingUrls,
  merge,
};

if (require.main === module) {
  const config = loadDeployConfig();
  process.stdout.write(`${JSON.stringify(publicConfig(config), null, 2)}\n`);
}
