import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true });
const src = new URL('./entry.txt', import.meta.url);
if (!existsSync(src)) throw new Error('entry.txt is missing next to main.ts — cannot build the entry');
copyFileSync(src, join(out, 'entry.txt'));
console.log('Copied entry.txt to ' + join(out, 'entry.txt'));
