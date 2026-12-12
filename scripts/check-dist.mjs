// Production build guard: fails if the deployable folder (dist/) contains
// anything that must not be published. Run after `npm run build`.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(import.meta.dirname, '..', 'dist');
const problems = [];
const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else files.push(path.relative(dist, p).split(path.sep).join('/'));
  }
};
walk(dist);

const bad = [
  [/\.map$/, 'source map'],
  [/\.(jpe?g|heic|png|zip)$/i, 'photo or archive (reference photos must never ship)'],
  [/(^|\/)(docs|reference|scripts|e2e|src)\//, 'internal folder'],
  [/\.(md|csv|ts|tsx)$/, 'internal document or source file'],
  [/(^|\/)\.env/, 'environment file'],
  [/whatsapp/i, 'reference photo name'],
];
for (const f of files) for (const [re, why] of bad) if (re.test(f)) problems.push(`${f}: ${why}`);

for (const required of [
  'index.html',
  '404.html',
  '_headers',
  'robots.txt',
  'tr.html',
  'en.html',
  'ar.html',
]) {
  if (!files.includes(required)) problems.push(`missing ${required}`);
}
const headers = fs.readFileSync(path.join(dist, '_headers'), 'utf8');
for (const h of [
  'Content-Security-Policy',
  'X-Robots-Tag: noindex',
  'X-Frame-Options: DENY',
  'X-Content-Type-Options: nosniff',
]) {
  if (!headers.includes(h)) problems.push(`_headers lacks ${h}`);
}
const CREDIT_HOSTS = [
  'unsplash\\.com',
  'www\\.flickr\\.com',
  'creativecommons\\.org',
  'www\\.rawpixel\\.com',
  'stocksnap\\.io',
  'wordpress\\.org',
  'www\\.magnific\\.com',
  'www\\.freepik\\.com',
];
const html = files.filter((f) => f.endsWith('.html'));
for (const f of html) {
  const s = fs.readFileSync(path.join(dist, f), 'utf8');
  if (!s.includes('<meta name="robots" content="noindex, nofollow" />'))
    problems.push(`${f}: no noindex meta`);
  if (/<script(?![^>]*\bsrc=)[^>]*>/.test(s)) problems.push(`${f}: inline script (blocked by CSP)`);
  // Photo credit links (ADR-016) are plain <a href> navigations to the source and licence
  // pages. They load nothing, so they are allowed for these hosts only.
  const stripped = s
    .replace(/https:\/\/react\.dev[^"' ]*/g, '')
    .replace(new RegExp(`href="https://(?:${CREDIT_HOSTS.join('|')})/[^"]*"`, 'g'), '');
  if (/https?:\/\/(?!localhost)/.test(stripped)) {
    // External URLs in HTML would be blocked by CSP anyway; flag them for review.
    const m = stripped
      .match(/https?:\/\/[^"' <)]+/g)
      ?.filter((u) => !u.startsWith('http://localhost'));
    if (m?.length) problems.push(`${f}: external URL ${m[0]}`);
  }
}
const js = files
  .filter((f) => f.endsWith('.js'))
  .map((f) => fs.readFileSync(path.join(dist, f), 'utf8'))
  .join('\n');
for (const [re, why] of [
  [/sk_live_|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY/, 'secret-like string'],
]) {
  if (re.test(js)) problems.push(`bundle: ${why}`);
}

const bytes = files.reduce((n, f) => n + fs.statSync(path.join(dist, f)).size, 0);
if (problems.length) {
  console.error(`dist check FAILED (${problems.length}):\n- ` + problems.slice(0, 40).join('\n- '));
  process.exit(1);
}
console.log(
  `dist check passed: ${files.length} files, ${html.length} HTML pages, ${(bytes / 1e6).toFixed(1)} MB, no internal files, headers present.`,
);
