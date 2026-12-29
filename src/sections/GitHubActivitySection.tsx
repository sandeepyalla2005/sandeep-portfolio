import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitBranch, Github, Star } from 'lucide-react';
import { SITE_META } from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';

interface GitHubUser {
  login: string;
  public_repos: number;
  followers: number;
  html_url: string;
  bio: string | null;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

/**
 * Clean editorial GitHub Activity section.
 * Never fabricates repositories, stars, or contributions.
 * Automatically loads live public data once SITE_META.githubUsername is set.
 */
export default function GitHubActivitySection() {
  const username = SITE_META.githubUsername.trim();
  const [profile, setProfile] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(Boolean(username));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!username) {
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    setError('');

    Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        signal: controller.signal,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
        { signal: controller.signal }
      ),
    ])
      .then(async ([userRes, repoRes]) => {
        if (!userRes.ok) throw new Error('Unable to load GitHub profile.');
        const userData = (await userRes.json()) as GitHubUser;
        const repoData = repoRes.ok ? ((await repoRes.json()) as GitHubRepo[]) : [];
        setProfile(userData);
        setRepos(repoData);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError('Could not reach GitHub API right now. Please check the username.');
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [username]);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="relative bg-studio-surface px-5 py-24 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="studio-rule mb-16" aria-hidden="true" />

        <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionTag index="10" label="GitHub Activity" />
            <h2
              id="github-heading"
              className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.035em] text-ink-950 sm:text-5xl"
            >
              Open-source &amp; <span className="text-electric-600">code.</span>
            </h2>
          </div>
          {profile && (
            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-link-underline inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-950 hover:text-electric-600"
            >
              <Github className="h-4 w-4 text-electric-600" />
              @{profile.login}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </RevealBlock>

        {!username ? (
          <div className="mt-10 rounded-2xl border border-dashed border-studio-lineStrong bg-studio-canvas p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-studio-line bg-studio-surface text-electric-600">
                  <Github className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink-950">
                    Connect Your Live GitHub Feed
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-600">
                    No repository or contribution data is fabricated here. Set{' '}
                    <code className="rounded bg-studio-muted px-1.5 py-0.5 font-mono text-xs text-electric-700">
                      githubUsername
                    </code>{' '}
                    inside{' '}
                    <code className="rounded bg-studio-muted px-1.5 py-0.5 font-mono text-xs">
                      src/data/portfolioData.ts
                    </code>{' '}
                    to automatically display your real public repositories and profile stats.
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-studio-line bg-studio-surface px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-500">
                Live API Ready
              </span>
            </div>
          </div>
        ) : loading ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl border border-studio-line bg-studio-muted/60"
              />
            ))}
          </div>
        ) : error ? (
          <p className="mt-10 rounded-2xl border border-studio-line bg-studio-canvas px-5 py-4 text-sm text-ink-600">
            {error}
          </p>
        ) : (
          <div className="mt-10 space-y-6">
            {profile && (
              <div className="flex flex-wrap items-center gap-6 border-y border-studio-line py-4 font-mono text-xs text-ink-600">
                <span>
                  <strong className="font-display text-base text-ink-950">
                    {profile.public_repos}
                  </strong>{' '}
                  public repositories
                </span>
                <span>
                  <strong className="font-display text-base text-ink-950">
                    {profile.followers}
                  </strong>{' '}
                  followers
                </span>
                {profile.bio && (
                  <span className="text-ink-500">{profile.bio}</span>
                )}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.05 }}
                  className="studio-panel studio-panel-hover group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="truncate font-display text-base font-bold text-ink-950 group-hover:text-electric-600">
                        {repo.name}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric-600" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-600">
                      {repo.description || 'No description provided on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-studio-line pt-3 font-mono text-[10.5px] text-ink-500">
                    <span>{repo.language || 'Code'}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitBranch className="h-3 w-3" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
