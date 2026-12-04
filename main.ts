// News-image entry for make.fun — "Sum up 3 December's world news in one image".
//
// The entry is the newspaper front page held in entry.png.b64 (the PNG's
// base64, since the repository holds text): six verified stories from
// Thursday 3 December 2026 — the Kyiv mall strike, the oil tanker mined in
// the Strait of Hormuz, the missile intercepted over Riyadh, Nepal's flood
// death toll, Bitcoin's two-year low, and the Denmark–France nuclear
// deterrence pact. The picture is 1024x683 and under 1 MiB.
//
// The program decodes that image to /output/entry.png. It runs with Node 22+,
// standard library only, no network, and writes the same bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const encoded = readFileSync(join(here, 'entry.png.b64'), 'utf8').replace(/\s+/g, '');
writeFileSync(join(outDir, 'entry.png'), Buffer.from(encoded, 'base64'));
