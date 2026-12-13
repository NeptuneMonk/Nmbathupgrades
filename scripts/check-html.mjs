import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("dist");
const files = [];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.name.endsWith(".html")) files.push(full);
  }
}

await walk(root);

const titles = new Map();
const failures = [];

function fail(file, message) {
  failures.push(`${path.relative(root, file)}: ${message}`);
}

const banned = [
  "lorem ipsum",
  "years of experience",
  "licensed and insured",
  "veteran-owned",
  "5-star",
  "five-star",
];

for (const file of files) {
  const html = await readFile(file, "utf8");
  const h1s = html.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) fail(file, `expected 1 h1, found ${h1s.length}`);

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? "";
  if (!title) fail(file, "missing title");
  else if (titles.has(title)) fail(file, `duplicate title shared with ${titles.get(title)}`);
  else titles.set(title, path.relative(root, file));

  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  if (description.length < 70 || description.length > 180) {
    fail(file, `description length ${description.length}`);
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  if (!canonical.startsWith("https://nmbathupgrades.com")) fail(file, "canonical is not the production origin");

  if (!html.includes('property="og:type"')) fail(file, "missing og:type");
  if (!html.includes('property="og:site_name"')) fail(file, "missing og:site_name");
  if (!html.includes('property="og:title"')) fail(file, "missing og:title");
  if (!html.includes('property="og:description"')) fail(file, "missing og:description");
  if (!html.includes(`property="og:url" content="${canonical}"`)) fail(file, "og:url does not match canonical");
  if (!html.includes('property="og:image" content="https://nmbathupgrades.com/og-image.jpg"')) {
    fail(file, "missing default og:image");
  }
  if (!html.includes('property="og:image:width" content="1200"')) fail(file, "missing og:image:width");
  if (!html.includes('property="og:image:height" content="630"')) fail(file, "missing og:image:height");
  if (!html.includes('property="og:image:alt"')) fail(file, "missing og:image:alt");
  if (!html.includes('name="twitter:card" content="summary_large_image"')) fail(file, "missing twitter card");
  if (!html.includes('name="twitter:title"')) fail(file, "missing twitter:title");
  if (!html.includes('name="twitter:description"')) fail(file, "missing twitter:description");
  if (!html.includes('name="twitter:image" content="https://nmbathupgrades.com/og-image.jpg"')) {
    fail(file, "missing twitter:image");
  }
  if (!html.includes('rel="icon" href="/favicon.ico?v=2"')) fail(file, "missing favicon.ico");
  if (!html.includes('rel="icon" href="/favicon.svg?v=2"')) fail(file, "missing favicon.svg");
  if (!html.includes('rel="apple-touch-icon" href="/apple-touch-icon.png?v=2"')) fail(file, "missing apple touch icon");
  if (!html.includes('rel="manifest" href="/site.webmanifest?v=2"')) fail(file, "missing web manifest");
  if (!html.includes("HomeAndConstructionBusiness")) fail(file, "missing HomeAndConstructionBusiness");
  if (!html.includes("LocalBusiness")) fail(file, "missing LocalBusiness");
  if (!html.includes("tel:+16052906399")) fail(file, "missing tel:+16052906399");
  if (!html.includes("(605) 290-6399")) fail(file, "missing visible phone");
  const publicEmail = "info@nmbathupgrades.com";
  if (!html.includes(`mailto:${publicEmail}`)) fail(file, "missing public email mailto");
  const jsonLdBlocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter((match) =>
    match[1].includes("application/ld+json"),
  );
  if (jsonLdBlocks.length === 0) fail(file, "missing JSON-LD");
  for (const match of jsonLdBlocks) {
    if (!match[2].includes(`"email":"${publicEmail}"`)) fail(file, "JSON-LD email is not the public address");
    if (match[2].includes("thismonkeybuilds@gmail.com")) fail(file, "form inbox is in JSON-LD");
  }
  const visible = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<[^>]+>/g, " ");
  if (visible.includes("thismonkeybuilds@gmail.com")) fail(file, "form inbox is in visible page text");
  if (!html.includes("NM Bath Upgrades is a DBA of Neptune Monkey LLC")) {
    fail(file, "missing exact DBA line");
  }
  const wrongEntity = "NM Construction" + " LLC";
  if (html.includes(wrongEntity) || html.includes("Construction" + " LLC")) {
    fail(file, "legal entity must be Neptune Monkey LLC");
  }
  if (/d\/b\/a/i.test(html)) fail(file, "use DBA, not d/b/a");
  if (!html.includes('href="/contact/"')) fail(file, "missing Contact link");
  if (/409\s+S\s+Dakota|57401|streetAddress|postalCode/i.test(html)) {
    fail(file, "street address or ZIP is still published");
  }
  if (!html.includes('name="viewport"')) fail(file, "missing viewport");

  const lower = html.toLowerCase();
  for (const phrase of banned) {
    if (lower.includes(phrase)) fail(file, `banned phrase: ${phrase}`);
  }
}

for (const asset of [
  "favicon.ico",
  "favicon.svg",
  "favicon-32.png",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png",
  "og-image.jpg",
  "site.webmanifest",
]) {
  try {
    await readFile(path.join(root, asset));
  } catch {
    failures.push(`missing ${asset}`);
  }
}

const manifest = JSON.parse(await readFile(path.join(root, "site.webmanifest"), "utf8"));
if (manifest.name !== "NM Bath Upgrades") failures.push(`manifest name is ${JSON.stringify(manifest.name)}`);
if (manifest.theme_color !== "#1a3f38") failures.push(`manifest theme_color is ${JSON.stringify(manifest.theme_color)}`);

const cname = (await readFile(path.join(root, "CNAME"), "utf8")).trim();
if (cname !== "nmbathupgrades.com") failures.push(`CNAME is ${JSON.stringify(cname)}`);

const robots = await readFile(path.join(root, "robots.txt"), "utf8");
if (!robots.includes("Sitemap: https://nmbathupgrades.com/sitemap-index.xml")) {
  failures.push("robots.txt is missing the sitemap URL");
}

await readFile(path.join(root, "sitemap-index.xml"), "utf8");
await readFile(path.join(root, ".nojekyll"));

const required = [
  "index.html",
  "services/index.html",
  "services/tub-to-shower/index.html",
  "services/walk-in-showers/index.html",
  "services/bathroom-remodels/index.html",
  "services/vanities-and-sinks/index.html",
  "services/tile-and-flooring/index.html",
  "services/accessibility/index.html",
  "gallery/index.html",
  "reviews/index.html",
  "about/index.html",
  "waterproofing-systems/index.html",
  "tools/index.html",
  "contact/index.html",
  "privacy/index.html",
  "quote-received/index.html",
  "service-areas/index.html",
  "service-areas/aberdeen/index.html",
  "service-areas/groton/index.html",
  "service-areas/mina/index.html",
  "service-areas/warner/index.html",
  "service-areas/ipswich/index.html",
  "service-areas/redfield/index.html",
  "service-areas/webster/index.html",
  "service-areas/mobridge/index.html",
  "service-areas/britton/index.html",
  "service-areas/frederick/index.html",
  "service-areas/sisseton/index.html",
  "service-areas/watertown/index.html",
  "404.html",
];

for (const relative of required) {
  try {
    await readFile(path.join(root, relative));
  } catch {
    failures.push(`missing ${relative}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Checked ${files.length} HTML files.`);
