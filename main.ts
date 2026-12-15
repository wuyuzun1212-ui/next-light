// NEXT LIGHT — make.fun entry builder.
// Copies game/ and screenshots/ into the output directory and writes the
// dossier with the vendored make.fun library. Node 22+ standard library
// only; running it twice produces a byte-identical dossier.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

for (const part of ['game', 'screenshots']) {
  rmSync(join(out, part), { recursive: true, force: true });
  mkdirSync(join(out, part), { recursive: true });
  cpSync(join(here, part), join(out, part), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`NEXT LIGHT: game + screenshots copied to ${out}, dossier ${dossier.length} bytes`);
