import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const themeforestPath = path.join(repoRoot, 'themeforest');
const picksPath = path.join(repoRoot, 'src', 'data', 'picks.json');
const allowlistPath = path.join(repoRoot, 'tools', 'allowed-hosts.json');
const picks = JSON.parse(await readFile(picksPath, 'utf8'));
const allowedHosts = JSON.parse(await readFile(allowlistPath, 'utf8'));

if (!Array.isArray(picks) || !Array.isArray(allowedHosts)) {
  throw new TypeError('Picks and allowed hosts must both be JSON arrays.');
}

const authors = [...new Set(picks
  .map((pick) => pick?.author)
  .filter((author) => typeof author === 'string' && author.length > 0))];
const authorPattern = authors.length > 0
  ? new RegExp(authors.map(escapeRegExp).join('|'), 'i')
  : null;
const allowedHostSet = new Set(allowedHosts.map((host) => {
  if (typeof host !== 'string' || host.length === 0) {
    throw new TypeError('Every allowed host must be a non-empty string.');
  }
  return host.toLowerCase();
}));
const pageExtensions = new Set(['.html', '.htm', '.xhtml', '.css', '.js', '.mjs', '.cjs', '.json']);
const errors = [];
let scannedFiles = 0;

// Pages we rebuilt ourselves: the starter plus every themeforest/<slug>/ folder.
await scanDirectory(path.join(repoRoot, 'public', 'starter'));
for (const entry of await readdir(themeforestPath, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith('_')) continue;
  await scanDirectory(path.join(themeforestPath, entry.name));
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${scannedFiles} ThemeForest page files; no obvious leakage found.`);
}

async function scanDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'source') await scanDirectory(filePath);
      continue;
    }

    if (!entry.isFile() || !pageExtensions.has(path.extname(entry.name).toLowerCase())) continue;
    scannedFiles += 1;

    const content = await readFile(filePath, 'utf8');
    const relativePath = path.relative(repoRoot, filePath);

    for (const match of content.matchAll(/(?:https?:)?\/\/[^\s"'`<>]+/gi)) {
      const host = parseHost(match[0]);
      if (host && (host.includes('envato') || host.includes('themeforest'))) {
        errors.push(`${relativePath}: references a ThemeForest or Envato host (${host}).`);
      }
    }

    for (const match of content.matchAll(/<(script|link)\b[^>]*?\b(src|href)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>/gi)) {
      const [, tagName, attribute, doubleQuoted, singleQuoted, unquoted] = match;
      const value = doubleQuoted ?? singleQuoted ?? unquoted;
      const host = parseHost(value);
      if (host && !isAllowedHost(host)) {
        errors.push(`${relativePath}: <${tagName}> ${attribute} uses a host outside the allowlist (${host}).`);
      }
    }

    if (/\.min\.js$/i.test(entry.name)) {
      const banner = leadingComments(content);
      if (/\b(?:themeforest|envato)\b/i.test(banner) || (authorPattern && authorPattern.test(banner))) {
        errors.push(`${relativePath}: minified JavaScript has a recognizable vendor or author banner.`);
      }
    }
  }
}

function parseHost(value) {
  const url = value.trim();
  if (!/^(?:https?:)?\/\//i.test(url)) return null;

  try {
    return new URL(url, 'https://relative.invalid').hostname.toLowerCase();
  } catch {
    return null;
  }
}

function isAllowedHost(host) {
  return [...allowedHostSet].some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
}

function leadingComments(source) {
  let remaining = source.replace(/^\uFEFF/, '');
  const comments = [];

  while (true) {
    remaining = remaining.trimStart();
    if (remaining.startsWith('/*')) {
      const end = remaining.indexOf('*/', 2);
      if (end === -1) break;
      comments.push(remaining.slice(2, end));
      remaining = remaining.slice(end + 2);
    } else if (remaining.startsWith('//')) {
      const end = remaining.indexOf('\n');
      comments.push(remaining.slice(2, end === -1 ? undefined : end));
      remaining = end === -1 ? '' : remaining.slice(end + 1);
    } else {
      break;
    }
  }

  return comments.join('\n');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
