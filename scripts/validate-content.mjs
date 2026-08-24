import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentPath = path.join(projectRoot, "src", "_data", "portfolio.json");
const schemaPath = path.join(projectRoot, "schema", "portfolio.schema.json");
const [content, schema] = await Promise.all([
  readFile(contentPath, "utf8").then(JSON.parse),
  readFile(schemaPath, "utf8").then(JSON.parse),
]);

const ajv = new Ajv({ allErrors: true, strict: false });
const validate = ajv.compile(schema);

if (!validate(content)) {
  console.error("Portfolio content is invalid:");
  for (const error of validate.errors ?? []) {
    console.error(`- ${error.instancePath || "/"} ${error.message}`);
  }
  process.exitCode = 1;
} else {
  const allowedInlineTags = /<\/?(?:strong|em)>/g;
  for (const [index, paragraph] of content.about.paragraphs.entries()) {
    const unsupportedMarkup = paragraph.html.replace(allowedInlineTags, "").match(/<[^>]+>/);
    if (unsupportedMarkup) {
      throw new Error(`about.paragraphs[${index}].html contains unsupported markup: ${unsupportedMarkup[0]}`);
    }
  }

  const publicAssets = [
    content.site.favicon,
    content.site.brandImage,
    content.site.profileImage,
    content.site.resumePath,
    content.site.workCvPath,
  ];

  for (const publicPath of publicAssets) {
    const sourcePath = publicPath.startsWith("assets/")
      ? path.join(projectRoot, "src", publicPath)
      : path.join(projectRoot, "src", "documents", publicPath);
    await access(sourcePath);
  }

  console.log("Portfolio content and referenced assets are valid.");
}
