import { rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.resolve(projectRoot, "_site");

if (path.dirname(outputDirectory) !== projectRoot || path.basename(outputDirectory) !== "_site") {
  throw new Error("Refusing to clean an unexpected output directory.");
}

await rm(outputDirectory, { recursive: true, force: true });
