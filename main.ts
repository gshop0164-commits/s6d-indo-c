// Indonesia C — 17,000 islands.
// Node 22, standard library only. Writes one line, at most 280 characters,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line is a checklist of the trip: surf, volcano sunrise, street food.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SEGMENTS = [
  'One country, 17,000 islands:',
  'surf Uluwatu, hike Bromo at sunrise, eat your way through Yogyakarta',
  '— Indonesia is the holiday your camera roll has been waiting for.',
];
const LINE = SEGMENTS.join(' ');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const clean = LINE.trim();
const n = [...clean].length;
if (n < 1 || n > 280) throw new Error(`line is ${n} characters, gate needs 1-280`);
if (/\n|\r/.test(clean)) throw new Error('line must be one line');
// Normalise the separator spacing so the line reads evenly.
const single = clean.replace(/\s+—\s+/g, ' — ').replace(/ {2,}/g, ' ');
writeFileSync(join(outDir, 'entry.txt'), single, 'utf8');
console.log(`wrote entry.txt (${[...single].length} chars)`);
