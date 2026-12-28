/**
 * Turns Hashnode's backup, the Markdown files at the top of this repository, into the pages'
 * source in src/content/posts (which is generated and never committed).
 *
 * Images live in /images. One that isn't there yet, from a new or edited post, is downloaded from
 * Hashnode into it, and a weekly workflow commits it. The site itself never loads images from Hashnode.
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import extras from '../extras.json' with { type: 'json' };

const root = fileURLToPath(new URL('../..', import.meta.url));
const imagesDir = join(root, 'images');
const outDir = join(root, 'site/src/content/posts');

/** Hashnode's front matter is flat `key: value` lines, with quotes around some of the values. */
function parse(text) {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text.replaceAll('\r\n', '\n'));
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split('\n')) {
    const at = line.indexOf(':');
    if (at < 1) continue;
    const value = line.slice(at + 1).trim();
    fields[line.slice(0, at)] = value.startsWith('"') ? JSON.parse(value) : value;
  }
  return fields.slug ? { fields, body: match[2].trim() } : null;
}

await mkdir(imagesDir, { recursive: true });
const saved = new Set(await readdir(imagesDir));
/** Covers with the label for how Claude took part, each named like the cover it stands in for. */
const labelled = new Set(await readdir(join(imagesDir, 'labelled')));

/** Each upload has its own address, so a file name never needs downloading twice. */
async function image(url) {
  const name = basename(new URL(url).pathname);
  if (!saved.has(name)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} for ${url}`);
    await writeFile(join(imagesDir, name), Buffer.from(await response.arrayBuffer()));
    saved.add(name);
    console.log(`Saved ${name}`);
  }
  return `../../../../images/${name}`;
}

const fence = /(^[^\S\n]*```[\s\S]*?^[^\S\n]*```[^\S\n]*$)/m;
/** Runs `change` on the prose only, leaving fenced code blocks as they are. */
const outsideCode = (body, change) =>
  body
    .split(fence)
    .map((part, index) => (index % 2 ? part : change(part)))
    .join('');

const video = (url) => {
  const { hostname, pathname, searchParams } = new URL(url);
  const id = hostname === 'youtu.be' ? pathname.slice(1) : searchParams.get('v');
  if (!id) throw new Error(`Unknown embed: ${url}`);
  return `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video" loading="lazy" allowfullscreen></iframe>`;
};

/** Hashnode counts about 195 words a minute. */
const minutes = (body) => {
  const words = body.replace(/\]\([^)]*\)|<[^>]+>/g, '').split(/\s+/).length;
  return Math.max(1, Math.round(words / 195));
};

async function convert({ fields, body }) {
  const topHeading = body.split(fence).some((part, index) => index % 2 === 0 && /^# /m.test(part));
  let text = outsideCode(body, (prose) => {
    const next = prose
      .replace(/(!\[[^\]]*\]\([^\s)]+) align="[a-z]+"\)/g, '$1)')
      .replace(/^%\[(\S+)\]$/gm, (_, url) => video(url))
      .replace(/^\$\$(.+)\$\$$/gm, (_, formula) => `$$\n${formula}\n$$`)
      // Money, as in $9 an hour, is not the start of a formula.
      .replace(/(^|[\s([£+])\$(?=\d)/gm, '$1\\$')
      .replaceAll('](https://risav.dev/', '](/')
      .replaceAll('](https://risav.dev)', '](/)');
    // The page title is the first-level heading, so a body with its own moves down a level.
    return topHeading ? next.replace(/^(#{1,5}) /gm, '#$1 ') : next;
  });
  for (const [, url] of [...text.matchAll(/!\[[^\]]*\]\((https:\/\/(?:cdn\.hashnode\.com|raw\.githubusercontent\.com\/risavkarna\/blog\/master\/images)\/[^\s)]+)\)/g)]) {
    text = text.replaceAll(`](${url})`, `](${await image(url)})`);
  }
  const own = extras.covers[fields.slug];
  const cover = fields.cover ? await image(fields.cover) : own && `../../../../images/${own}`;
  const label = cover && labelled.has(basename(cover));
  const head = {
    title: fields.title,
    subtitle: extras.subtitles[fields.slug],
    minutes: minutes(body),
    date: fields.datePublished,
    seoTitle: fields.seoTitle?.trim(),
    description: fields.seoDescription,
    canonical: fields.canonical,
    cover: label ? `../../../../images/labelled/${basename(cover)}` : cover,
    labelled: label,
    share: fields.ogImage && (await image(fields.ogImage)),
    lang: fields.slug.endsWith('-nep') ? 'ne' : undefined,
  };
  const lines = Object.entries(head)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  return `---\n${lines.join('\n')}\n---\n\n${text}\n`;
}

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
const seen = new Set();
for (const file of (await readdir(root)).filter((name) => name.endsWith('.md'))) {
  const post = parse(await readFile(join(root, file), 'utf8'));
  if (!post) continue;
  const { slug } = post.fields;
  if (seen.has(slug)) throw new Error(`Two posts use the address /${slug}`);
  seen.add(slug);
  await writeFile(join(outDir, `${slug}.md`), await convert(post));
}
for (const slug of [extras.pinned, ...Object.keys(extras.covers), ...Object.keys(extras.subtitles)]) {
  if (!seen.has(slug)) throw new Error(`extras.json: no essay at ${slug}`);
}
if (!seen.size) throw new Error('No posts found');
console.log(`${seen.size} posts`);
