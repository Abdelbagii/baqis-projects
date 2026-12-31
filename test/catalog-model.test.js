import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { filterRepos, normalizeRepos } from "../catalog-model.js";

test("snapshot contains only public Baqi repositories", () => {
  const snapshot = JSON.parse(readFileSync(new URL("../projects.json", import.meta.url), "utf8"));
  const repos = normalizeRepos(snapshot);
  assert.equal(repos.length, 39);
  assert.ok(repos.some((repo) => repo.name === "RepoAtlas"));
  assert.ok(repos.some((repo) => repo.name === "website-launch-check"));
  assert.ok(repos.every((repo) => repo.url.startsWith("https://github.com/Abdelbagii/")));
  assert.ok(!repos.some((repo) => repo.name === "fyp2-public-demo"));
});

test("search and language filters work together", () => {
  const repos = normalizeRepos([
    { name: "Shelfspace", url: "https://github.com/Abdelbagii/Shelfspace", language: "JavaScript", description: "Movies and albums", updated_at: "2026-12-29" },
    { name: "TaskTrail", url: "https://github.com/Abdelbagii/tasktrail", language: "Python", description: "Tasks", updated_at: "2026-12-28" },
    { name: "Private", url: "https://github.com/Abdelbagii/Private", private: true },
  ]);
  assert.equal(repos.length, 2);
  assert.deepEqual(filterRepos(repos, { query: "album", language: "JavaScript" }).map((r) => r.name), ["Shelfspace"]);
  assert.deepEqual(filterRepos(repos, { sort: "name" }).map((r) => r.name), ["Shelfspace", "TaskTrail"]);
});
