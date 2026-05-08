# Deployment — smartidima.com

Step-by-step from local repo to a live, search-indexed site at **smartidima.com**.

## 1. Push to GitHub

The repo is already initialized locally. Create the remote, then push:

```bash
gh repo create smartidima.com --public --source=. --remote=origin --description "Personal portfolio for Smart Idima"
git push -u origin main
```

If you prefer the web UI: create an empty repo on GitHub (no README, no .gitignore — those live here), then:

```bash
git remote add origin git@github.com:Tramsnf/smartidima.com.git
git push -u origin main
```

## 2. Connect to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `Tramsnf/smartidima.com`.
2. Framework preset: **Next.js** (auto-detected).
3. Root directory: leave blank (the repo root is the app).
4. Build command and output directory: leave the defaults.
5. Add environment variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL` = `https://smartidima.com`
   - `NEXT_PUBLIC_GITHUB_USERNAME` = `Tramsnf`
   - `GITHUB_TOKEN` = a fine-grained token with `public_repo:read` (lifts the GitHub API rate limit during builds)
   - `GOOGLE_SITE_VERIFICATION` = the value from Google Search Console (set this after step 4)

Click **Deploy**. The first build will produce a `*.vercel.app` URL.

## 3. Point smartidima.com at Vercel

In your registrar's DNS panel:

| Type    | Host  | Value                  | TTL   |
| ------- | ----- | ---------------------- | ----- |
| A       | `@`   | `76.76.21.21`          | 300s  |
| CNAME   | `www` | `cname.vercel-dns.com` | 300s  |

Then in Vercel **Project → Settings → Domains**:

1. Add `smartidima.com` → choose "Set as the production domain".
2. Add `www.smartidima.com` → choose "Redirect to apex".

Vercel will auto-issue an SSL cert via Let's Encrypt. You can verify with:

```bash
curl -I https://smartidima.com
# expect: HTTP/2 200, strict-transport-security: max-age=63072000; includeSubDomains; preload
```

## 4. Submit to Google Search Console

1. Open [search.google.com/search-console](https://search.google.com/search-console).
2. **Add property → URL prefix → `https://smartidima.com`**.
3. Choose the **HTML tag** verification method, copy the `content` attribute value.
4. Add it to Vercel as `GOOGLE_SITE_VERIFICATION` (just the value, not the full meta tag) and redeploy.
5. Click **Verify** in Search Console.
6. **Sitemaps → Add a new sitemap → `sitemap.xml`** → Submit.

You should see "Success" within a few minutes. First crawl typically takes 24–72 hours.

## 5. Submit to Bing

1. [bing.com/webmasters](https://www.bing.com/webmasters/) → Add site.
2. Bing supports **Import from Google Search Console** — fastest path.
3. Otherwise use the same HTML tag verification, or DNS TXT.
4. Sitemaps → Submit `https://smartidima.com/sitemap.xml`.

## 6. Verify live

```bash
# Robots and sitemap reachable
curl https://smartidima.com/robots.txt
curl https://smartidima.com/sitemap.xml

# Person JSON-LD inlined
curl -s https://smartidima.com | grep -A2 'application/ld+json'

# OpenGraph image renders
curl -I https://smartidima.com/opengraph-image
```

Run [PageSpeed Insights](https://pagespeed.web.dev/) and [validator.schema.org](https://validator.schema.org/) on the live URL — both should be clean.

## 7. Optional: link from elsewhere

External links are a stronger relevance signal than self-submitting a sitemap. Once live:

- Add `smartidima.com` to your GitHub profile bio.
- Add it to the LinkedIn "Websites" field on your profile.
- Add it as the homepage on `Tramsnf/Receipts`, `NexusTyper-Pro`, and `claurst` via `gh repo edit --homepage`.
- If you publish on Medium / Substack / X, link the post titles back to project pages on smartidima.com.

## Rolling updates

Every push to `main` triggers a Vercel preview build for non-default branches and a production build on the default branch. The portfolio is fully static (`generateStaticParams` + ISR-disabled sitemap), so deploys complete in well under a minute.

For content edits (résumé, projects, papers), edit the relevant file under `src/content/`, push, and the new content appears in production after the build completes.
