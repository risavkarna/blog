import links from '../../comments.json';

const REPO = 'risavkarna/blog';
/** In this category only maintainers and Giscus can open a discussion; anyone can reply. */
const CATEGORY = 'Announcements';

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

interface Repository {
  repositoryId: string;
  categories: { id: string; name: string }[];
}

/**
 * The ids Giscus needs, looked up at build time so that nobody has to copy them around. Null, which
 * leaves Giscus out, until its app is installed and Discussions is on. An outage at Giscus does the
 * same rather than stop a post from being published; the next build brings the comments back.
 */
async function findGiscus() {
  try {
    const response = await fetch(`https://giscus.app/api/discussions/categories?repo=${REPO}`, {
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`${response.status} ${await response.text()}`);
    const { repositoryId, categories } = (await response.json()) as Repository;
    const category = categories.find(({ name }) => name === CATEGORY);
    if (!category) throw new Error(`no ${CATEGORY} category`);
    return { repo: REPO, repoId: repositoryId, category: CATEGORY, categoryId: category.id };
  } catch (error) {
    console.warn(`Built without Giscus for ${REPO}: ${error}`);
    return null;
  }
}

let giscus: ReturnType<typeof findGiscus> | undefined;
export const getGiscus = () => (giscus ??= findGiscus());
