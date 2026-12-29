const GITHUB_PREFIX = "https://github.com/Abdelbagii/";

export function normalizeRepo(raw) {
  if (!raw || raw.private === true) return null;
  const url = raw.html_url || raw.url;
  if (typeof raw.name !== "string" || !raw.name || typeof url !== "string" ||
      !url.toLowerCase().startsWith(GITHUB_PREFIX.toLowerCase())) return null;
  if (raw.owner?.login && raw.owner.login.toLowerCase() !== "abdelbagii") return null;

  return {
    name: raw.name,
    description: typeof raw.description === "string" && raw.description.trim()
      ? raw.description.trim() : "Explore this project on GitHub.",
    language: raw.language || "Other",
    url,
    homepage: typeof raw.homepage === "string" && /^https:\/\//i.test(raw.homepage)
      ? raw.homepage : null,
    updatedAt: Number.isNaN(Date.parse(raw.updated_at)) ? "1970-01-01T00:00:00Z" : raw.updated_at,
  };
}

export function normalizeRepos(rawRepos) {
  if (!Array.isArray(rawRepos)) return [];
  const unique = new Map();
  for (const raw of rawRepos) {
    const repo = normalizeRepo(raw);
    if (repo) unique.set(repo.name.toLowerCase(), repo);
  }
  return [...unique.values()];
}

export function filterRepos(repos, { query = "", language = "All", sort = "newest" } = {}) {
  const needle = query.trim().toLowerCase();
  const matches = repos.filter((repo) =>
    (language === "All" || repo.language === language) &&
    (!needle || `${repo.name} ${repo.description} ${repo.language}`.toLowerCase().includes(needle))
  );
  if (sort === "name") matches.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "oldest") matches.sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
  else matches.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return matches;
}
