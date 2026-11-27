import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(path.join(root, "src/app.js"), "utf8");
const built = await readFile(path.join(root, "dist/app.js"), "utf8");

assert.equal(source, built, "dist/app.js must be built from src/app.js");

function extractFunction(name) {
  const pattern = new RegExp(`^function ${name}\\([^\\n]*\\) \\{[\\s\\S]*?^\\}`, "m");
  const match = source.match(pattern);
  assert.ok(match, `${name} must be present in src/app.js`);
  return match[0];
}

const diagnostics = new Function(
  `${extractFunction("stripQueryForDiagnostics")}\n` +
    `${extractFunction("sanitizeDiagnosticLogUrls")}\n` +
    "return { stripQueryForDiagnostics, sanitizeDiagnosticLogUrls };"
)();

assert.equal(
  diagnostics.stripQueryForDiagnostics(
    "https://provider.test/player_api.php?username=alice&password=secret"
  ),
  "https://provider.test/player_api.php"
);
assert.equal(
  diagnostics.stripQueryForDiagnostics("https://provider.test/player_api.php"),
  "https://provider.test/player_api.php"
);

const logs = [
  { context: { url: "https://provider.test/api?username=alice&password=secret" } },
  { context: { url: "https://provider.test/api" } },
  { context: {} },
  null
];

assert.equal(diagnostics.sanitizeDiagnosticLogUrls(logs), true);
assert.equal(logs[0].context.url, "https://provider.test/api");
assert.equal(logs[1].context.url, "https://provider.test/api");
assert.equal(diagnostics.sanitizeDiagnosticLogUrls(logs), false);

console.log("Source/build alignment and diagnostic URL sanitization checks passed.");
