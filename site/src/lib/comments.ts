import links from '../../comments.json';

const NETWORKS = {
  x: { name: 'X', host: /^(x|twitter)\.com$/ },
  mastodon: { name: 'Mastodon', host: /./ },
  linkedin: { name: 'LinkedIn', host: /^([a-z]+\.)?linkedin\.com$/ },
};

/** The posts on other networks where readers can comment on an essay, from comments.json. */
export function getThreads(slug: string) {
  const threads = (links as Record<string, Record<string, string>>)[slug] ?? {};
  for (const [network, url] of Object.entries(threads)) {
    const known = NETWORKS[network as keyof typeof NETWORKS];
    if (!known) throw new Error(`comments.json: ${slug} names an unknown network, ${network}`);
    if (!/^https:\/\/\S+$/.test(url) || !known.host.test(new URL(url).hostname))
      throw new Error(`comments.json: ${slug} needs the address of a ${known.name} post, not ${url}`);
  }
  return Object.entries(NETWORKS)
    .filter(([network]) => threads[network])
    .map(([network, { name }]) => ({ name, url: threads[network] }));
}

export function checkSlugs(slugs: string[]) {
  const unknown = Object.keys(links).filter((slug) => !slugs.includes(slug));
  if (unknown.length) throw new Error(`comments.json: no essay at ${unknown.join(', ')}`);
}

/** From https://giscus.app/api/discussions/categories?repo=risavkarna/blog; they don't change. */
export const giscus = {
  repo: 'risavkarna/blog',
  repoId: 'MDEwOlJlcG9zaXRvcnkyMzIwNDYzMTA=',
  // In this category only maintainers and Giscus can open a discussion; anyone can reply.
  category: 'Announcements',
  categoryId: 'DIC_kwDODdS-5s4DOZ8k',
};
