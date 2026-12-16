// Writes a page for every garment, docs/garment/<id>.md, from what tools/render.mjs saved (the app's report of the
// garment, its picture and the loops of its fabrics) and three hand-written files in tools/data: prices.json,
// wikipedia.json and search.json. It also links the group pages (Dresses, Swimsuits…) to the garment pages, removes the
// page of a garment that is gone, and leaves a page at each old address of a renamed garment that sends the reader on
// (the app's MERGED: old id → new id, which also keeps old ?g= links working). No Chrome and no network.
//
//   node tools/pages.mjs [path to sew-fantasy, default ../sew-fantasy]
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const here = resolve(fileURLToPath(import.meta.url), "../..");
const repo = resolve(process.argv[2] || join(here, "../sew-fantasy"));
const { assemble } = await import(pathToFileURL(join(repo, "assemble.mjs")));
const page = assemble(), SF = new Function(page.match(/<script id="shared-code">([\s\S]*?)<\/script>/)[1] + ";return SF")();
const MERGED = new Function("return " + page.match(/const MERGED = (\{[^}]*\});/)[1])();
const data = f => JSON.parse(readFileSync(join(here, "tools/data", f), "utf8"));
const P = data("prices.json"), W = data("wikipedia.json"), Q = data("search.json").garments;
const APP = "https://neoneye.github.io/sew-fantasy/";
const made = "<!-- Written by tools/pages.mjs. Do not edit by hand. -->";

const plain = s => String(s).replace(/\s*\([^)]*\)/g, "").trim();
// "Viscose crepe, dark cherries, scattered" reads as "viscose crepe (dark cherries)" in a sentence, "Denim, solid colour" as "denim"
const bare = s => { const [cl, pr] = plain(s).split(", "); return pr && !/^solid colou?r$/i.test(pr) ? `${cl} (${pr})` : cl; };
const wiki = t => `[${t}](https://en.wikipedia.org/wiki/${encodeURIComponent(t.replace(/ /g, "_")).replace(/%2C/g, ",")})`;
const SHOPS = [["Amazon", q => `https://www.amazon.com/s?k=${q}`], ["Etsy", q => `https://www.etsy.com/search?q=${q}`], ["eBay", q => `https://www.ebay.com/sch/i.html?_nkw=${q}`], ["Google Shopping", q => `https://www.google.com/search?tbm=shop&q=${q}`]];
const shops = words => SHOPS.map(([name, url]) => `[${name}](${url(encodeURIComponent(words).replace(/%20/g, "+"))})`).join(" · ");
const usd = n => `USD&nbsp;${n}`, eur = n => `EUR&nbsp;${Math.max(1, Math.round(n * P.eurPerUsd))}`;   // a price never breaks across lines
const firstLower = s => s.charAt(0).toLowerCase() + s.slice(1);

// The nearest plain colour word, for a search in a shop.
const COLOURS = { black: "#111111", white: "#f4f4f2", cream: "#efe6cf", beige: "#d6c4a3", grey: "#8a8c90", silver: "#c4c7cc", red: "#c0262d", burgundy: "#6e1a2b", pink: "#e58fb0", "pale pink": "#f2c8d0", peach: "#efbfa2", orange: "#e57a2a", brown: "#6b4a2f", camel: "#b48a5a", yellow: "#e8cf3a", gold: "#c9a13b", olive: "#6b6b2f", green: "#2f7a3a", mint: "#a8dcc0", teal: "#1f7a7a", blue: "#2f5bb0", "light blue": "#a8c8ee", navy: "#1c2a4a", purple: "#6a3a8a", lilac: "#b9a2d6" };
const rgb = h => { const s = String(h).replace("#", ""); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) || 0); };
const colourWord = h => { const a = rgb(h); let best = "", d = Infinity; for (const [w, c] of Object.entries(COLOURS)) { const b = rgb(c), e = (a[0] - b[0]) ** 2 * 0.3 + (a[1] - b[1]) ** 2 * 0.59 + (a[2] - b[2]) ** 2 * 0.11; if (e < d) { d = e; best = w; } } return best; };

// What a cloth costs: a length off the roll, a remnant, or an area of skin.
function cost(c) {
  const m = P.perMetre[c.cid], s = P.perSquareMetre[c.cid];
  if (m == null && s == null) return null;
  const perM2 = s != null ? s : m / 1.5;
  const v = c.small ? c.area * 1.3 / 10000 * perM2 : c.hide ? c.skin * perM2 : c.buy / 100 * m * (c.width / 150);
  return Math.max(1, Math.round(v));
}

// Which group page (Dresses, Swimsuits…) describes each garment: the one that links to it.
const groupDir = join(here, "docs/garments"), groupPage = {};
for (const f of readdirSync(groupDir).filter(f => f.endsWith(".md") && !["index.md", "cloths.md"].includes(f))) {
  let s = readFileSync(join(groupDir, f), "utf8"); const title = (s.match(/^# (.+)$/m) || [])[1] || f;
  for (const m of s.matchAll(/\?stage=finished&g=([a-z0-9]+)\)/g)) if (!groupPage[m[1]]) groupPage[m[1]] = { file: f, title };
  // each "Open it" link there gets a link to the garment's own page beside it
  const out = s.replace(/(?<!\]\(\.\.\/garment\/[a-z0-9]+\.md\) · )\[Open it\]\((https:\/\/neoneye\.github\.io\/sew-fantasy\/\?stage=finished&g=([a-z0-9]+))\)/g, (all, url, id) => existsSync(join(here, "tools/data/garments", id + ".json")) ? `[Its page](../garment/${id}.md) · [Open it](${url})` : all);
  if (out !== s) writeFileSync(join(groupDir, f), out);
}

mkdirSync(join(here, "docs/garment"), { recursive: true });
let n = 0;
for (const [id, G] of Object.entries(SF.GARMENTS)) {
  const file = join(here, "tools/data/garments", id + ".json"); if (!existsSync(file)) continue;
  const R = JSON.parse(readFileSync(file, "utf8")), name = G.name, g = R.glance;
  const groups = SF.PRODUCTS.filter(p => p.ids.includes(id)).map(p => p.name);
  const pic = `../media/garments/${id}.jpg`, hasPic = existsSync(join(here, "docs/media/garments", id + ".jpg"));
  const cloths = R.cloths.map(c => { const fab = R.fabrics.find(f => f.ids.includes(c.ids[0])) || R.fabrics[0] || {}; return { ...c, fab, usd: cost(c) }; });
  const total = cloths.every(c => c.usd != null) ? cloths.reduce((a, c) => a + c.usd, 0) : null;
  const clothList = [...new Set(cloths.map(c => `${colourWord(c.colour)} ${firstLower(bare(c.text))}`))];
  const and = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  const kind = groups.length ? firstLower(groups[0]).replace(/s$/, "").replace(/ and .*/, "") : "garment";
  const desc = `${name}: ${and(clothList)}. ${g.pieces} pattern pieces${total != null ? `, about USD ${total} of cloth` : ""}. See it worn on a 3D mannequin, how its cloth shines, and where to find one.`;

  const L = ["---", `description: ${JSON.stringify(desc)}`, ...(hasPic ? [`image: media/garments/${id}.jpg`] : []), "---", "", made, "", `# ${name}`, ""];
  L.push('<div class="sf-garment" markdown>', "");
  if (hasPic) L.push(`![${name}, worn on the Sew Fantasy mannequin](${pic}){ .sf-pic width="450" height="600" }`, "");
  L.push(`${groups.length === 1 && !/^the |^retro/i.test(groups[0]) ? `One of the ${firstLower(groups[0])} in Sew Fantasy` : groups.length ? `A garment in Sew Fantasy, in ${and(groups.map(n => `*${n}*`))}` : "A garment in Sew Fantasy"}, made of ${and(clothList)}. It is cut as ${g.pieces} pattern pieces and sewn in ${g.steps} steps on ${g.machines} ${g.machines === 1 ? "kind" : "kinds"} of machine${g.level ? `; the sewing is for the ${firstLower(g.level)} level` : ""}.`, "");
  L.push(`[Open it in Sew Fantasy](${APP}?stage=finished&g=${id}){ .md-button .md-button--primary } [Its sewing instructions](${APP}?stage=finished&tab=export&g=${id}){ .md-button }`, "", "</div>", "");

  L.push(`## The cloth${cloths.length > 1 ? "s" : ""}`, "");
  for (const c of cloths) {
    const C = SF.CLOTHS[c.cid] || {}, slug = c.fab.slug, hasLoop = slug && existsSync(join(here, "docs/media/fabrics", slug + ".mp4"));
    const links = [...(W.cloths[c.cid] || []), ...(W.prints[c.fab.print] || [])].filter((t, i, a) => a.indexOf(t) === i);
    L.push('<div class="sf-fabric" markdown>', "");
    // Zensical rewrites <source src> as a path from this .md file, but leaves poster as written: a path from the page
    if (hasLoop) L.push(`<video class="sf-loop" autoplay muted loop playsinline preload="metadata" poster="../../media/fabrics/${slug}.jpg" width="200" height="200" aria-label="${plain(c.text)}, turning in the light"><source src="../media/fabrics/${slug}.mp4" type="video/mp4"></video>`, "");
    L.push('<div markdown>', "");
    L.push(`**${c.text}**, ${colourWord(c.colour)}  `);
    L.push(`${C.kind ? `${C.kind === "leather" ? "Leather" : C.kind === "knit" ? "A knit" : "A woven cloth"}, about ${C.weight} g/m², ${C.stretch ? `stretches ${C.stretch} %` : "no stretch"}. ` : ""}${C.note || ""}  `);
    L.push(`To buy: ${firstLower(c.buyText)}${c.usd != null ? `, about **${usd(c.usd)} / ${eur(c.usd)}**` : ""}.  `);
    if (links.length) L.push(`Wikipedia: ${links.map(wiki).join(" · ")}`);
    L.push("", "</div>", "", "</div>", "");
  }
  if (total != null) L.push(`**The cloth${cloths.length > 1 ? "s" : ""} in all: about ${usd(total)} / ${eur(total)}**, for the standard woman, size M, at typical shop prices (${P.date}; 1 USD = ${P.eurPerUsd} EUR). Zips, buttons, elastic and thread are not counted.`, "");

  L.push("## Find it", "", "Searches in shops, with the words filled in. Sew Fantasy earns nothing from them.", "", "| Look for | Search in |", "|---|---|");
  L.push(`| Something like it | ${shops(Q[id] || plain(name).replace(/,/g, ""))} |`);
  for (const c of cloths.slice(0, 3)) {
    const pr = SF.PRINTS[c.fab.print], C = SF.CLOTHS[c.cid] || {};
    const words = [colourWord(c.colour), plain(C.name || c.cid).toLowerCase(), pr && c.fab.print !== "solid" && !/placement/.test(pr.name) ? plain(pr.name).toLowerCase().replace(/,.*/, "") : "", C.kind === "leather" ? "hide" : "fabric"].filter(Boolean).join(" ");
    L.push(`| The cloth: ${firstLower(bare(c.text))} | ${shops(words)} |`);
  }
  L.push("");

  L.push("## How it is made", "");
  const names = [...new Set(R.pieces.map(p => p.name.replace(/,? (left|right)$/i, "")))];
  L.push(`**The pieces:** ${names.join(", ")}.`, "");
  L.push("**The steps:**", "");
  R.steps.forEach((s, i) => L.push(`${i + 1}. ${s.name} (${firstLower(String(s.machine).replace(/ \(.*$/, ""))})`));
  L.push("");
  if (R.notions && R.notions.length) L.push("**Also needed:**", "", ...R.notions.map(t => `- ${t}`), "");
  L.push(`The pattern, the cutting layout and every step in detail are in [its sewing instructions](${APP}?stage=finished&tab=export&g=${id}), made by the app for any figure.`, "");

  L.push("## More", "");
  const more = [];
  if (groups.length) more.push(`In **Cloth → Categories** under ${and(groups)}. Wikipedia: ${groups.flatMap(gn => W.groups[gn] || []).map(wiki).join(" · ") || "none"}`);
  if (groupPage[id]) more.push(`Described with others like it on [${groupPage[id].title}](../garments/${groupPage[id].file}).`);
  more.push(`Its id is \`${id}\`: a link with \`?g=${id}\` opens Sew Fantasy with it. All garments are in [the list](../garments/index.md).`);
  L.push(...more.map(t => `- ${t}`), "");
  writeFileSync(join(here, "docs/garment", id + ".md"), L.join("\n"));
  n++;
}
// Pages of garments that are gone; for an old id, a page at its old address that sends the reader to the new one.
const dir = join(here, "docs/garment");
for (const f of readdirSync(dir)) {
  const id = f.replace(/\.md$/, "");
  if (f.endsWith(".md") && !SF.GARMENTS[id]) { rmSync(join(dir, f)); console.log(`removed ${f}`); }
  if (!f.includes(".") && !SF.GARMENTS[MERGED[id]] && !(SF.GLOVES || {})[id]) rmSync(join(dir, f), { recursive: true });
}
let moved = 0;
for (const [old, id] of Object.entries(MERGED)) {
  if (!SF.GARMENTS[id] || SF.GARMENTS[old] || !existsSync(join(dir, id + ".md"))) continue;
  const to = `https://neoneye.github.io/sew-fantasy/documentation/garment/${id}/`, name = SF.GARMENTS[id].name.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  mkdirSync(join(dir, old), { recursive: true });
  writeFileSync(join(dir, old, "index.html"), `<!DOCTYPE html>\n<!-- Written by tools/pages.mjs: the garment "${old}" is now "${id}". -->\n<html lang="en"><head><meta charset="utf-8"><title>${name}</title><meta name="robots" content="noindex"><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=../${id}/"></head>\n<body><p>This page has moved: <a href="../${id}/">${name}</a>.</p></body></html>\n`);
  moved++;
}
// The gloves were garments until they became an accessory (Accessories → Gloves): their old pages send the reader to it.
for (const [id, g] of Object.entries(SF.GLOVES || {})) {
  const to = "https://neoneye.github.io/sew-fantasy/documentation/guide/shoes/#gloves", name = g.name.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  mkdirSync(join(dir, id), { recursive: true });
  writeFileSync(join(dir, id, "index.html"), `<!DOCTYPE html>\n<!-- Written by tools/pages.mjs: the gloves "${id}" are now an accessory. -->\n<html lang="en"><head><meta charset="utf-8"><title>${name}</title><meta name="robots" content="noindex"><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=../../guide/shoes/#gloves"></head>\n<body><p>The gloves are now worn as an accessory: <a href="../../guide/shoes/#gloves">${name}</a>.</p></body></html>\n`);
  moved++;
}
console.log(`${n} garment pages, ${moved} old addresses sent on`);
