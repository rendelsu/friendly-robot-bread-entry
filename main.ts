// Friendly Robot Bread: writes the entry picture to /output/entry.png.
// The picture ships in this repository; the program only copies it out,
// using nothing beyond the Node standard library.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.umask(0o022);
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
copyFileSync(source, join(outDir, "entry.png"));
console.log("wrote /output/entry.png");
