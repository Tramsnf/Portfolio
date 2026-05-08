/**
 * Fetches public repo metadata for the configured GitHub user and writes
 * a typed JSON file under `src/content/generated/repos.json` for use as
 * a build-time data source. Runs in CI before `next build`.
 *
 * Usage: `npm run fetch:github` (uses GITHUB_TOKEN env if available).
 */

import { Octokit } from "@octokit/rest";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "Tramsnf";
const OUTPUT = "src/content/generated/repos.json";

interface RepoEntry {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  pushedAt: string;
  archived: boolean;
}

async function main() {
  const octokit = new Octokit({
    auth: process.env.GITHUB_TOKEN || undefined,
    userAgent: "smartidima.com",
  });

  const repos: RepoEntry[] = [];

  for await (const response of octokit.paginate.iterator(octokit.repos.listForUser, {
    username: USERNAME,
    type: "owner",
    sort: "pushed",
    direction: "desc",
    per_page: 100,
  })) {
    for (const r of response.data) {
      if (r.fork) continue;
      if (r.private) continue;
      repos.push({
        name: r.name,
        description: r.description ?? null,
        url: r.html_url,
        homepage: r.homepage ?? null,
        language: r.language ?? null,
        topics: r.topics ?? [],
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        pushedAt: r.pushed_at ?? new Date().toISOString(),
        archived: r.archived ?? false,
      });
    }
  }

  await mkdir(dirname(OUTPUT), { recursive: true });
  await writeFile(OUTPUT, JSON.stringify(repos, null, 2) + "\n", "utf8");

  // eslint-disable-next-line no-console
  console.log(`Wrote ${repos.length} repos to ${OUTPUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
