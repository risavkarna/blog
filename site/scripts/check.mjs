/** Stops a deploy that would lose a post, an old address, an image or a link between pages. */
import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vercel from '../vercel.json' with { type: 'json' };

const root = fileURLToPath(new URL('../..', import.meta.url));
const dist = join(root, 'site/dist');
const exists = (path) =>
  access(path).then(
    () => true,
    () => false,
  );
const problems = [];

for (const file of (await readdir(root)).filter((name) => name.endsWith('.md'))) {
  const slug = /^slug: (\S+)$/m.exec((await readFile(join(root, file), 'utf8')).split('\n---\n')[0]);
  if (slug && !(await exists(join(dist, `${slug[1]}.html`)))) problems.push(`No page for /${slug[1]}`);
}
for (const { source, destination } of vercel.redirects) {
  const page = destination === '/' ? '/index.html' : destination;
  if (!(await exists(join(dist, page))) && !(await exists(join(dist, `${page}.html`)))) problems.push(`${source} forwards to a missing page`);
}
for (const file of (await readdir(dist, { recursive: true })).filter((name) => name.endsWith('.html'))) {
  const html = await readFile(join(dist, file), 'utf8');
  if (/src="https:\/\/cdn\.hashnode\.com/.test(html)) problems.push(`${file} loads a Hashnode image`);
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"/][^"]*|\/)"/g)) {
    const path = link.replace(/[?#].*$/, '');
    const found =
      path === '/' ||
      vercel.redirects.some(({ source }) => source === path) ||
      (await exists(join(dist, path))) ||
      (await exists(join(dist, `${path}.html`)));
    if (!found) problems.push(`${file} links to ${path}, which is missing`);
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Every post, redirect, image and internal link is in place');
