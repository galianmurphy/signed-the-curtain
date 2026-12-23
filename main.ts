// Entry for make.fun "The Mosquito That Found You at 3 A.M.: One Line".
// Writes exactly one funny line (<=100 chars, naming the time, the place
// in the room, and where on the body it bit) to /output/entry.txt.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `3 a.m., behind the bedroom curtain: your ankle slipped out of the blanket, so I signed it.`;

if ([...line].length > 100) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
