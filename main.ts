// Signed, The Curtain — a mosquito's 3 a.m. confession.
// The bounty asks for one line naming the hour, the spot in the
// room, and the place on the body that got bitten.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const confession =
  '3 a.m., behind the bedroom curtain: your ankle slipped out of the blanket, so I signed it.';

const characters = [...confession];
if (characters.length > 100) {
  throw new Error(`confession runs ${characters.length} characters, over the 100 cap`);
}
if (confession.includes('\n')) {
  throw new Error('a confession is one line, never two');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), confession + '\n', 'utf8');
console.log(`the curtain signed in ${characters.length} characters`);
