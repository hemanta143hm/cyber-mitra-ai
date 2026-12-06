# Termux setup (32-bit Android ARM)

Next.js 14.2.21 ignores `experimental.useWasmBinary` for its android/arm
classification. This project installs the matching `@next/swc-wasm-nodejs`
package and patches Next's SWC loader to select WASM first on Android ARM.

From project root:
```sh
cd apps/web
cp ../../.env.example .env.local
npm install
npm run dev
```
Preserve an existing `.env.local`. WASM may compile more slowly than native SWC.
The patch stops safely if the expected Next.js 14.2.21 loader expression changes.
