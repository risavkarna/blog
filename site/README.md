# risav.dev

The site at [risav.dev](https://risav.dev), built with Astro from the posts at the top of this
repository and served by GitHub Pages.

- **Publishing:** write on Hashnode as before. Its backup commits the post to `master`, and
  `.github/workflows/site.yml` builds and deploys the site. An edit made straight to a post's file
  here is also published, until Hashnode next writes that file.
- **Addresses:** a post's `slug` is its address, so `slug: pens` is served at `/pens`. Old addresses
  that forward to a post are in `redirects.json`.
- **Images:** every image a post uses from Hashnode is kept in `/images`. New ones are added by the
  workflow.
- **Checks:** the build fails, and nothing is deployed, if a post, redirect, image or link between
  posts is missing.

```sh
cd site
npm ci
npm run dev     # http://localhost:4321
npm run build   # build into dist, then run the checks
```
