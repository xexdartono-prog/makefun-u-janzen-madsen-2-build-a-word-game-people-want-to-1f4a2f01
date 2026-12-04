import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyTreeFresh(fromDir: string, toDir: string): void {
  if (!existsSync(fromDir)) {
    throw new Error('missing directory to hand in: ' + fromDir);
  }
  mkdirSync(toDir, { recursive: true });
  const names = readdirSync(fromDir).sort();
  for (const name of names) {
    const fromPath = join(fromDir, name);
    const toPath = join(toDir, name);
    if (statSync(fromPath).isDirectory()) {
      copyTreeFresh(fromPath, toPath);
    } else {
      writeFileSync(toPath, readFileSync(fromPath));
    }
  }
}

function handInEntry(): void {
  mkdirSync(outputDir, { recursive: true });
  copyTreeFresh(join(repoDir, 'game'), join(outputDir, 'game'));
  copyTreeFresh(join(repoDir, 'screenshots'), join(outputDir, 'screenshots'));
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  if (!existsSync(join(outputDir, 'dossier.json'))) {
    throw new Error('dossier.json was not written');
  }
}

handInEntry();
