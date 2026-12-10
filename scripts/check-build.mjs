import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(projectRoot, "_site");
const siteUrl = new URL("https://musharaf-hossain-cs.github.io/");
const pages = new Map([
  ["index.html", "/"],
  ["resume.html", "/resume.html"],
  ["404.html", "/404.html"],
]);
const expectedAssets = [
  "musharaf_resume.pdf",
  "cv-musharaf-work.pdf",
  "assets/css/bootstrap.min.css",
  "assets/css/bootstrap.min.css.map",
  "assets/js/bootstrap.min.js",
  "assets/img/favicon.jpg",
  "assets/img/favicon.svg",
  "assets/img/profile.jpg",
  "assets/img/profile.svg",
  "assets/img/og.png",
  "assets/fonts/geist-OFL.txt",
  "assets/fonts/space-grotesk-OFL.txt",
];
const requiredHomeIds = ["top", "research", "projects", "experience", "education", "awards", "skills", "contact"];

function readOutput(file) {
  return readFile(path.join(outputDirectory, file), "utf8");
}

await Promise.all(expectedAssets.map((file) => access(path.join(outputDirectory, file))));

const htmlByFile = new Map(await Promise.all([...pages.keys()].map(async (file) => [file, await readOutput(file)])));
const idsByFile = new Map();
for (const [file, html] of htmlByFile) {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
  const uniqueIds = new Set(ids);
  if (uniqueIds.size !== ids.length) throw new Error(file + " contains duplicate IDs.");
  idsByFile.set(file, uniqueIds);

  const canonicalUrl = new URL(pages.get(file), siteUrl).href;
  if (!html.includes('<link rel="canonical" href="' + canonicalUrl + '">') ||
      !html.includes('<meta property="og:url" content="' + canonicalUrl + '">') ||
      !html.includes('<meta property="og:image" content="' + siteUrl.href + 'assets/img/og.png">') ||
      !html.includes('<meta name="twitter:image" content="' + siteUrl.href + 'assets/img/og.png">')) {
    throw new Error(file + " is missing canonical or social preview metadata.");
  }
}
if (!htmlByFile.get("404.html").includes('<meta name="robots" content="noindex">')) {
  throw new Error("404.html is missing its noindex directive.");
}

for (const id of requiredHomeIds) {
  if (!idsByFile.get("index.html").has(id)) throw new Error("Missing home fragment #" + id);
}

const brokenReferences = [];
async function checkReferences(fromFile, references) {
  for (const reference of references) {
    const url = new URL(reference, new URL(fromFile, siteUrl));
    if (url.origin !== siteUrl.origin) continue;

    let target = decodeURIComponent(url.pathname).slice(1);
    if (url.pathname.endsWith("/")) target += "index.html";

    try {
      await access(path.join(outputDirectory, target));
      if (url.hash && pages.has(target) && !idsByFile.get(target).has(decodeURIComponent(url.hash.slice(1)))) {
        brokenReferences.push(fromFile + " -> " + reference + " (missing ID)");
      }
    } catch {
      brokenReferences.push(fromFile + " -> " + reference + " (missing file)");
    }
  }
}

for (const [file, html] of htmlByFile) {
  const references = [...html.matchAll(/\s(?:href|src|data)="([^"]+)"/g)].map(([, url]) => url);
  for (const [, srcset] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    references.push(...srcset.split(",").map((candidate) => candidate.trim().split(/\s+/, 1)[0]));
  }
  await checkReferences(file, references);
}

const stylesheet = "assets/css/style.css";
const css = await readOutput(stylesheet);
await checkReferences(stylesheet, [...css.matchAll(/url\(\s*["']?([^"'\s)]+)["']?\s*\)/g)].map(([, url]) => url));

if (brokenReferences.length) {
  throw new Error("Broken internal references:\n- " + brokenReferences.join("\n- "));
}

console.log("Generated routes, metadata, fragments, and asset references are valid.");
