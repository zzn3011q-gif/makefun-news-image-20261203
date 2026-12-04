// News-image entry for make.fun — "Sum up 3 December's world news in one image".
//
// The entry is the newspaper front page in entry.png (a binary PNG, 1024x683,
// under 1 MiB): six verified stories from Thursday 3 December 2026 — the Kyiv
// mall strike, the oil tanker mined in the Strait of Hormuz, the missile
// intercepted over Riyadh, Nepal's flood death toll, Bitcoin's two-year low,
// and the Denmark–France nuclear deterrence pact.
//
// The program copies that image to /output/entry.png. It runs with Node 22+,
// standard library only, no network, and writes the same bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));
