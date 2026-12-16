// Writes the pages that are lists taken from the page itself: every garment and every cloth, and the counts of them on
// the front page.
//
//   node tools/tables.mjs [path to sew-fantasy, default ../sew-fantasy]
import { writeFileSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const repo = resolve(process.argv[2] || "../sew-fantasy");
const { assemble } = await import(pathToFileURL(resolve(repo, "assemble.mjs")));
const SF = new Function(assemble().match(/<script id="shared-code">([\s\S]*?)<\/script>/)[1] + ";return SF")();
const APP = "https://neoneye.github.io/sew-fantasy/";
const made = "<!-- Written by tools/tables.mjs. Do not edit by hand. -->\n";
const cell = s => String(s).replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();

const G = SF.GARMENTS, ids = Object.keys(G), seen = new Set();
let md = `---\ndescription: "All ${ids.length} garments in Sew Fantasy by category, each with a link that opens it on the 3D mannequin."\n---\n\n# Every garment\n\n${made}\nAll ${ids.length} garments, in the groups of **Cloth → Categories**. A garment can be in several groups. Click a name for its page: its picture, how its cloth shines, what the cloth costs and where to find one. The id is what a link to the app needs: \`?g=\` followed by it.\n`;
for (const { name: group, ids: list } of SF.PRODUCTS) {
  md += `\n## ${group}\n\n| Garment | Cloth as designed | Id |\n|---|---|---|\n`;
  for (const id of list) { seen.add(id); md += `| [${cell(G[id].name)}](../garment/${id}.md) | ${cell(SF.CLOTHS[G[id].cloth].name)} | \`${id}\` |\n`; }
}
const rest = ids.filter(id => !seen.has(id));
if (rest.length) { md += `\n## Others\n\n| Garment | Cloth as designed | Id |\n|---|---|---|\n`; for (const id of rest) md += `| [${cell(G[id].name)}](../garment/${id}.md) | ${cell(SF.CLOTHS[G[id].cloth].name)} | \`${id}\` |\n`; }
writeFileSync("docs/garments/index.md", md);

const C = Object.entries(SF.CLOTHS), kinds = [["knit", "Knits"], ["woven", "Wovens"], ["leather", "Leathers"]];
md = `---\ndescription: "The ${C.length} cloths and ${Object.keys(SF.PRINTS).length} prints in Sew Fantasy, with the weight, stretch and character of each cloth."\n---\n\n# Cloths and prints\n\n${made}\nThe ${C.length} cloths and ${Object.keys(SF.PRINTS).length} prints that **Cloth → Customize** offers. The weight is that of a square metre. A cloth changes how a garment looks, the needles and the care in its instructions, and how much a seam may ease; it does not change how the garment is cut.\n`;
for (const [k, title] of kinds) {
  const list = C.filter(([, c]) => c.kind === k); if (!list.length) continue;
  md += `\n## ${title}\n\n| Cloth | Weight | Stretch | About it | Id |\n|---|---|---|---|---|\n`;
  for (const [id, c] of list) md += `| ${cell(c.name)} | ${c.weight} g | ${c.stretch} % | ${cell(c.note || "")} | \`${id}\` |\n`;
}
const other = C.filter(([, c]) => !kinds.some(([k]) => k === c.kind));
if (other.length) { md += `\n## Others\n\n| Cloth | Weight | Stretch | About it | Id |\n|---|---|---|---|---|\n`; for (const [id, c] of other) md += `| ${cell(c.name)} | ${c.weight} g | ${c.stretch} % | ${cell(c.note || "")} | \`${id}\` |\n`; }
md += `\n## Prints\n\n${Object.entries(SF.PRINTS).map(([id, p]) => `${cell(p.name)} (\`${id}\`)`).join(", ")}.\n`;
writeFileSync("docs/garments/cloths.md", md);
// the counts on the front page, which is written by hand
const home = "docs/index.md", nP = Object.keys(SF.PRINTS).length;
writeFileSync(home, readFileSync(home, "utf8").replace(/A mannequin, \d+ garments/, `A mannequin, ${ids.length} garments`).replace(/\[All \d+\]\(garments\/index\.md\)/, `[All ${ids.length}](garments/index.md)`).replace(/\[\d+ cloths and \d+ prints\]\(garments\/cloths\.md\)/, `[${C.length} cloths and ${nP} prints](garments/cloths.md)`));
console.log(`${ids.length} garments, ${C.length} cloths, ${Object.keys(SF.PRINTS).length} prints`);
