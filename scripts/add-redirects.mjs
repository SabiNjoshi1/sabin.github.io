// Post-build: emit redirect stubs so the old /posts/<id>.html URLs keep
// working (instantly forwarding to the clean /posts/<id>/ URLs).
// GitHub Pages serves these as static files — no server config needed.
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const POSTS_DIR = join(process.cwd(), 'dist', 'posts');
const SITE = 'https://sabin.is-a.dev';

const ids = readdirSync(POSTS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

for (const id of ids) {
  const clean = `${SITE}/posts/${id}/`;
  const stub = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta http-equiv="refresh" content="0; url=/posts/${id}/"/>
<link rel="canonical" href="${clean}"/>
<title>Redirecting…</title>
<script>location.replace('/posts/${id}/')</script>
</head>
<body>
<p>Redirecting to <a href="/posts/${id}/">/posts/${id}/</a>…</p>
</body>
</html>
`;
  writeFileSync(join(POSTS_DIR, `${id}.html`), stub);
}

console.log(`redirect stubs: ${ids.length} legacy .html URLs → clean URLs`);