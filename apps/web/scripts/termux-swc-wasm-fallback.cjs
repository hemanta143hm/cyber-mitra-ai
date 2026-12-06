const fs = require("fs");
const path = require("path");

const isTermux =
  (process.env.PREFIX || "").includes("/com.termux/") ||
  Boolean(process.env.TERMUX_VERSION);

if (!isTermux) {
  console.log("[termux-swc] Skipped outside Termux.");
  process.exit(0);
}

const file = path.join(
  __dirname,
  "../node_modules/next/dist/build/swc/index.js"
);

if (!fs.existsSync(file)) {
  console.error("[termux-swc] Next.js SWC loader not found.");
  process.exit(1);
}

let source = fs.readFileSync(file, "utf8");

const original =
  "const shouldLoadWasmFallbackFirst = !disableWasmFallback && unsupportedPlatform && useWasmBinary || isWebContainer;";

const patched =
  "const shouldLoadWasmFallbackFirst = !disableWasmFallback && useWasmBinary || isWebContainer;";

if (source.includes(patched)) {
  console.log("[termux-swc] WASM-first fallback already enabled.");
} else if (source.includes(original)) {
  source = source.replace(original, patched);
  fs.writeFileSync(file, source);
  console.log("[termux-swc] Android ARM WASM-first fallback enabled.");
} else {
  console.error("[termux-swc] Unexpected Next.js loader code.");
  process.exit(1);
}
