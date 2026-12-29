import { filterRepos, normalizeRepos } from "./catalog-model.js";

const $ = (selector) => document.querySelector(selector);
const grid = $("#repo-grid");
const search = $("#project-search");
const languageFilter = $("#language-filter");
const sort = $("#project-sort");
const more = $("#load-more");
const empty = $("#catalog-empty");
let repos = [];
let visibleCount = 12;

function makeCard(repo) {
  const card = document.createElement("article");
  card.className = "repo-card";
  card.innerHTML = `
    <div class="repo-top"><span class="repo-language"></span><span class="repo-year"></span></div>
    <h3></h3><p></p><div class="repo-links"></div>`;
  card.querySelector(".repo-language").textContent = repo.language;
  card.querySelector(".repo-year").textContent = new Date(repo.updatedAt).getFullYear();
  card.querySelector("h3").textContent = repo.name;
  card.querySelector("p").textContent = repo.description;
  const links = card.querySelector(".repo-links");
  const code = document.createElement("a");
  code.href = repo.url;
  code.target = "_blank";
  code.rel = "noopener noreferrer";
  code.textContent = "View code ↗";
  links.append(code);
  if (repo.homepage) {
    const live = document.createElement("a");
    live.href = repo.homepage;
    live.target = "_blank";
    live.rel = "noopener noreferrer";
    live.textContent = "Live site ↗";
    links.append(live);
  }
  return card;
}

function updateLanguages() {
  const selected = languageFilter.value;
  const languages = [...new Set(repos.map((repo) => repo.language))].sort();
  languageFilter.replaceChildren(new Option("All languages", "All"));
  for (const language of languages) languageFilter.add(new Option(language, language));
  languageFilter.value = languages.includes(selected) ? selected : "All";
}

function render() {
  const filtered = filterRepos(repos, {
    query: search.value, language: languageFilter.value, sort: sort.value,
  });
  const shown = filtered.slice(0, visibleCount);
  grid.replaceChildren(...shown.map(makeCard));
  $("#project-count").textContent = `${filtered.length} of ${repos.length} projects`;
  empty.hidden = filtered.length !== 0;
  more.hidden = shown.length >= filtered.length;
  more.firstChild.textContent = `Show more projects (${filtered.length - shown.length} left) `;
}

async function loadSnapshot() {
  const response = await fetch("projects.json");
  if (!response.ok) throw new Error("Could not load projects.");
  repos = normalizeRepos(await response.json());
  updateLanguages();
  render();
}

async function loadLatestFromGitHub() {
  const latest = [];
  for (let page = 1; page <= 5; page++) {
    const response = await fetch(
      `https://api.github.com/users/Abdelbagii/repos?type=owner&per_page=100&page=${page}&sort=updated`
    );
    if (!response.ok) throw new Error("GitHub is temporarily unavailable.");
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error("Unexpected GitHub response.");
    latest.push(...batch);
    if (batch.length < 100) break;
  }
  const normalized = normalizeRepos(latest);
  if (normalized.length) {
    repos = normalized;
    updateLanguages();
    render();
  }
}

for (const control of [search, languageFilter, sort]) {
  control.addEventListener("input", () => { visibleCount = 12; render(); });
}
more.addEventListener("click", () => { visibleCount += 12; render(); });

loadSnapshot()
  .then(() => loadLatestFromGitHub())
  .catch(() => {
    if (!repos.length) $("#project-count").textContent = "Projects are unavailable right now.";
  });
