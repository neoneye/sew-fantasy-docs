// Checks every article in tools/data/wikipedia.json against English Wikipedia: it must exist and must not be a
// disambiguation page. Run it after changing that file; the page generator itself uses no network.
//
//   node tools/wikipedia-check.mjs
import { readFileSync } from "node:fs";

const W = JSON.parse(readFileSync(new URL("./data/wikipedia.json", import.meta.url), "utf8"));
const titles = [...new Set([W.cloths, W.prints, W.groups].flatMap(o => Object.values(o).flat()))];
const bad = [];
for (let i = 0; i < titles.length; i += 40) {
  const batch = titles.slice(i, i + 40), url = "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageprops&ppprop=disambiguation&titles=" + encodeURIComponent(batch.join("|"));
  const r = await (await fetch(url, { headers: { "user-agent": "docs-link-check/1.0" } })).json(), q = r.query || {};
  const norm = t => ((q.normalized || []).find(n => n.from === t) || {}).to || t, redir = t => ((q.redirects || []).find(n => n.from === t) || {}).to || t;
  const pages = Object.values(q.pages || {});
  for (const t of batch) { const p = pages.find(p => p.title === redir(norm(t))); if (!p || "missing" in p) bad.push(`${t}: no such article`); else if (p.pageprops && "disambiguation" in p.pageprops) bad.push(`${t}: a disambiguation page`); }
}
console.log(`${titles.length} articles, ${bad.length} wrong${bad.length ? ":\n  " + bad.join("\n  ") : ""}`);
process.exit(bad.length ? 1 : 0);
