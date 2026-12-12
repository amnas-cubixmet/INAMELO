// Verify and restore the locked local dependencies before starting Next.js.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const modules = path.join(root, 'node_modules');
const lockfile = path.join(root, 'package-lock.json');
const marker = path.join(modules, '.inamelo-dependency-fingerprint');
const npm = process.env.npm_execpath;

function fail(message) {
  console.error('[INAMELO setup] ' + message);
  process.exit(1);
}

if (Number(process.versions.node.split('.')[0]) < 22) {
  fail('Node.js 22 or newer is required.');
}
if (!npm || !fs.existsSync(npm)) {
  fail('Run npm run setup (or npm run dev) from the project folder.');
}
if (!fs.existsSync(lockfile)) {
  fail('package-lock.json is missing. Restore the tracked lockfile first.');
}

const fingerprint = crypto.createHash('sha256')
  .update(fs.readFileSync(lockfile))
  .update(fs.readFileSync(path.join(root, 'package.json')))
  .update([process.platform, process.arch, process.versions.modules].join(':'))
  .digest('hex');

function npmRun(args, stdio) {
  return spawnSync(process.execPath, [npm, ...args], {
    cwd: root, stdio, env: process.env
  });
}

function criticalFilesPresent() {
  const next = path.join(modules, 'next', 'dist', 'bin', 'next');
  const bin = path.join(modules, '.bin', process.platform === 'win32' ? 'next.cmd' : 'next');
  if (!fs.existsSync(next) || !fs.existsSync(bin)) return false;
  try {
    require.resolve('three', { paths: [root] });
  } catch { return false; }
  if (process.platform === 'win32' && process.arch === 'x64') {
    return fs.existsSync(path.join(modules, '@next', 'swc-win32-x64-msvc', 'next-swc.win32-x64-msvc.node'));
  }
  return true;
}

function matchesFingerprint() {
  try { return fs.readFileSync(marker, 'utf8').trim() === fingerprint; }
  catch { return false; }
}

if (matchesFingerprint() && criticalFilesPresent() &&
    npmRun(['ls', '--all', '--include=dev'], 'ignore').status === 0) {
  console.log('[INAMELO setup] Dependencies ready.');
  process.exit(0);
}

console.log('[INAMELO setup] Installing dependencies from package-lock.json...');
const result = npmRun(['ci', '--include=dev', '--include=optional'], 'inherit');
if (result.error || result.status !== 0) {
  fail('Installation failed. If Windows reports EPERM, stop existing Next.js/Node processes that use this project and retry. Check the network and npm output as well.');
}
if (!criticalFilesPresent() || npmRun(['ls', '--all', '--include=dev'], 'ignore').status !== 0) {
  fail('Dependency installation is incomplete. Check the npm output and platform dependencies.');
}
try {
  fs.writeFileSync(marker, fingerprint + '\n');
} catch (error) {
  fail('Could not save setup state: ' + error.message);
}
console.log('[INAMELO setup] Dependencies installed successfully.');
