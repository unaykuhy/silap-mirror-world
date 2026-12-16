// SILAP: The World Behind the Mirror -- the hand-in program (Node 22, standard library only).
// It copies this repository's game/ and screenshots/ into the output directory and writes
// dossier.json with the vendored make.fun library. Every path comes from this file's own
// location, never from the process's working directory, so the program writes the same bytes
// whichever directory it is started from. Outside the grader, MAKEFUN_OUTPUT_DIR stands in
// for /output:   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
// A fresh copy every run: a stale file from an earlier run must never leak into the dossier.
rmSync(join(out, 'game'), { recursive: true, force: true });
rmSync(join(out, 'screenshots'), { recursive: true, force: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps the scorer's gate.json holds for this bounty: the text the judge reads, up to four
// screenshots of at most 256 KiB each, game/ within its file, byte and path limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const countFiles = (dir: string): number => {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) total += 1 + countFiles(join(dir, entry.name));
    else total += 1;
  }
  return total;
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = existsSync(join(out, 'screenshots')) ? readdirSync(join(out, 'screenshots')).length : 0;
  console.log(
    `main.ts: wrote ${join(out, 'dossier.json')} (${dossier.length} bytes) from game/ ` +
      `(${countFiles(join(out, 'game'))} entries) and ${shots} screenshot(s)`,
  );
  if (existsSync(join(out, 'game', 'index.html'))) {
    console.log(`main.ts: game/index.html is ${statSync(join(out, 'game', 'index.html')).size} bytes`);
  }
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
