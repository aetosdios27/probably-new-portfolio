import { describe, it as test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { openSource } from "../content/portfolio";
import { selectContributions, type GitHubPullRequest } from "./open-source-policy";
import snapshot from "../content/open-source-snapshot.json";

function pr(repository: string, number: number, merged = true, date = "2026-10-01T00:00:00Z"): GitHubPullRequest {
  return {
    html_url: `https://github.com/${repository}/pull/${number}`, number,
    title: "fix: a specific implementation change", state: merged ? "closed" : "open",
    updated_at: date, user: { login: "aetosdios27" },
    pull_request: { merged_at: merged ? date : null },
  };
}

describe("curated contribution feed", () => {
  test("excludes personal repos, other authors, drafts, and closed unmerged PRs", () => {
    const allowed = pr("meta/rocksdb", 1);
    const other = { ...pr("meta/rocksdb", 2), user: { login: "someone-else" } };
    const draft = { ...pr("meta/rocksdb", 3, false), draft: true };
    const closed = { ...pr("meta/rocksdb", 4, false), state: "closed" };
    assert.deepEqual(selectContributions([allowed, pr("friend/tiny-repo", 5), other, draft, closed]).map((item) => item.number), [1]);
  });

  test("prefers merged over newer open PRs in the same repo and sorts by activity", () => {
    const result = selectContributions([
      pr("HelixDB/helix-db", 1, true, "2026-09-01T00:00:00Z"),
      pr("HelixDB/helix-db", 2, false, "2026-10-01T00:00:00Z"),
      pr("meta/rocksdb", 3, false, "2026-09-10T00:00:00Z"),
      pr("zed-industries/zed", 4, true, "2026-09-05T00:00:00Z"),
    ]);
    assert.deepEqual(result.map((item) => item.number), [3, 4, 1]);
    assert.equal(result.filter((item) => item.status === "Open").length, 1);
  });

  test("caps the list at seven and never displays more than one open PR", () => {
    const items = Array.from({ length: 8 }, (_, i) => pr(`meta/repo-${i}`, i + 1));
    assert.equal(selectContributions(items).length, 7);
    assert.equal(selectContributions(items.map((item) => ({ ...item, state: "open", pull_request: { merged_at: null } }))).length, 1);
  });

  test("verified snapshot follows the live policy and preserves editorial descriptions", () => {
    const result = selectContributions(snapshot.items, { "https://github.com/zed-industries/zed/pull/61048": "Honor window preferences when opening remote projects" });
    assert.deepEqual(result.map((item) => item.name), ["DataFusion", "HelixDB", "Knowhere", "Turso", "Zed", "Nix", "NativeLink"]);
    assert.equal(result.filter((item) => item.status === "Merged").length, 7);
    assert.equal(result.find((item) => item.name === "Zed")?.description, "Honor window preferences when opening remote projects");
  });

  test("every listed contribution has an editorial description and a local logo", () => {
    const descriptions = Object.fromEntries(openSource.map((item) => [item.href, item.description]));
    for (const item of selectContributions(snapshot.items, descriptions)) {
      assert.ok(descriptions[item.href], `${item.name} #${item.number} falls back to its GitHub title`);
      assert.ok(item.description.length <= 72, `${item.name}: the tooltip runs past two lines`);
      assert.ok(existsSync(new URL(`../../public/images/organizations/${item.organization}.png`, import.meta.url)), `${item.organization} has no logo`);
    }
  });
});
