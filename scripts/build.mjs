import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "dist");
const files = [
  ["src/app.js", "app.js"],
  ["src/assets/index.html", "index.html"],
  ["src/assets/index.css", "index.css"],
  ["src/assets/hls.min.js", "hls.min.js"]
];

await mkdir(outputDirectory, { recursive: true });

for (const [source, output] of files) {
  await copyFile(path.join(root, source), path.join(outputDirectory, output));
}
