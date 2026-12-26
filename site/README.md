# risav.dev

The site at [risav.dev](https://risav.dev), built with Astro from the posts at the top of this
repository and served by Vercel.

- **Publishing:** write on Hashnode as before. Its backup commits the post to `master`, and
  Vercel builds and deploys the site, as set up in `vercel.json`. The Vercel project's root directory
  is `site`, with files outside it included, since the posts and images are there. An edit made straight to a post's file
  here is also published, until Hashnode next writes that file.
- **Addresses:** a post's `slug` is its address, so `slug: pens` is served at `/pens`. Old addresses
  that forward to a post are in `vercel.json`.
- **Series:** Hashnode's backup doesn't say which series a post is in, so `series.json` does. Add a
  new post's slug there to list it at `/series/…`. `"front": false` leaves a series off the front page.
- **Front page:** `extras.json` holds what Hashnode's backup leaves out: the pinned essay, subtitles, and
  covers for essays that have none on Hashnode. An essay without a subtitle there shows its SEO
  description, if it has one.
- **Images:** every image a post uses from Hashnode is kept in `/images`. The build downloads new
  ones, and `.github/workflows/images.yml` commits them once a week.
- **Labels:** a cover in `/images/labelled` replaces the one of the same name in `/images`. These carry
  the label for the model and how it took part. A cover changed on Hashnode has a new name, so it
  shows without a label until a labelled copy is added.
- **Comments:** readers comment through [Giscus](https://giscus.app), which keeps them in this
  repository's Discussions, under Announcements. It loads when a reader asks for it. It needs
  Discussions turned on and the [Giscus app](https://github.com/apps/giscus) installed here. To
  also link an essay's posts elsewhere, add them to `comments.json`; each network is optional:

  ```json
  {
    "pens": {
      "x": "https://x.com/…",
      "mastodon": "https://…",
      "linkedin": "https://www.linkedin.com/…"
    }
  }
  ```

- **Checks:** the build fails, and nothing is deployed, if a post, redirect, image or link between
  posts is missing.

```sh
cd site
npm ci
npm run dev     # http://localhost:4321
npm run build   # build into dist, then run the checks
```
