import type { Plugin } from 'vite';

export interface RepoStarTarget {
  repo: string;
  fallback: number;
}

const sessionCache = new Map<string, number>();

async function fetchRepoStars(repo: string, fallback: number): Promise<number> {
  const cached = sessionCache.get(repo);
  if (cached !== undefined) return cached;

  const headers: Record<string, string> = {
    'User-Agent': 'dyokism-portfolio-builder',
    Accept: 'application/vnd.github.v3+json',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers,
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = (await res.json()) as { stargazers_count?: number };
      if (typeof data.stargazers_count === 'number') {
        sessionCache.set(repo, data.stargazers_count);
        return data.stargazers_count;
      }
    }
  } catch {
    // Keep fallback count when offline or rate-limited
  }

  return fallback;
}

export function prerenderStarsPlugin(targets: RepoStarTarget[]): Plugin {
  return {
    name: 'prerender-github-stars',
    transformIndexHtml: {
      order: 'pre',
      async handler(html: string) {
        const counts = await Promise.all(
          targets.map(async ({ repo, fallback }) => ({
            repo,
            stars: await fetchRepoStars(repo, fallback),
          }))
        );

        let output = html;
        for (const { repo, stars } of counts) {
          output = output.replaceAll(`<!--STAR:${repo}-->`, String(stars));
        }
        return output;
      },
    },
  };
}
