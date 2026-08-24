import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(projectRoot, "_site");
const expectedFiles = [
  "index.html",
  "resume.html",
  "404.html",
  "musharaf_resume.pdf",
  "cv-musharaf-work.pdf",
  "assets/css/style.css",
  "assets/css/bootstrap.min.css",
  "assets/css/bootstrap.min.css.map",
  "assets/js/app.js",
  "assets/js/bootstrap.min.js",
  "assets/img/favicon.jpg",
  "assets/img/favicon.svg",
  "assets/img/profile.jpg",
  "assets/img/profile.svg",
  "assets/img/og.png"
];

await Promise.all(expectedFiles.map((file) => access(path.join(outputDirectory, file))));

const htmlFiles = ["index.html", "resume.html", "404.html"];
const missingTargets = [];

for (const htmlFile of htmlFiles) {
  const html = await readFile(path.join(outputDirectory, htmlFile), "utf8");
  if (/\b(?:undefined|null)\b/.test(html)) {
    throw new Error(`${htmlFile} contains an unresolved value.`);
  }

  const references = [...html.matchAll(/(?:href|src|data)="([^"]+)"/g)].map((match) => match[1]);
  for (const reference of references) {
    if (/^(?:https?:|mailto:|tel:|#)/.test(reference)) continue;
    const withoutFragment = reference.split("#", 1)[0];
    if (!withoutFragment) continue;
    const target = withoutFragment.startsWith("/")
      ? path.join(outputDirectory, withoutFragment.slice(1))
      : path.resolve(outputDirectory, path.dirname(htmlFile), withoutFragment);
    try {
      await access(target);
    } catch {
      missingTargets.push(`${htmlFile} -> ${reference}`);
    }
  }
}

if (missingTargets.length) {
  throw new Error(`Broken internal references:\n${missingTargets.map((item) => `- ${item}`).join("\n")}`);
}

console.log("Generated pages and internal asset references are valid.");
