import type { APIRoute } from 'astro';
import { getPosts } from '@/lib/posts';

const escape = (text: string) =>
  text.replace(/[<>&"']/g, (character) => `&#${character.charCodeAt(0)};`);

/** At /rss.xml, the address Hashnode used, so existing feed readers keep working. */
export const GET: APIRoute = async ({ site }) => {
  const items = (await getPosts()).map(({ id, data }) => {
    const url = new URL(id, site).href;
    const description = data.description
      ? `<description>${escape(data.description)}</description>`
      : '';
    return `<item><title>${escape(data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${data.date.toUTCString()}</pubDate>${description}</item>`;
  });
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>risav.dev</title><link>${site}</link><atom:link href="${new URL('rss.xml', site)}" rel="self" type="application/rss+xml"/><description>Essays by Risav Karna</description><language>en</language>
${items.join('\n')}
</channel></rss>
`;
  return new Response(feed, { headers: { 'content-type': 'application/xml' } });
};
