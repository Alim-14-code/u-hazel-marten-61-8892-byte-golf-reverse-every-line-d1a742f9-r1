// Read the input file, reverse every line by code points,
// and write the answer to the output file.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR || '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const text = readFileSync(path, 'utf8');
  writeFileSync(resolve(join(INPUT.replace(/in$/, 'out'), name.map((c) => c === 'i' ? 'o' : c).join(''))), [...text].reverse().join('').split('\n').reverse().join('\n').replace(/\n?$/, '\n').slice(0, text.length === 0 ? 0 : undefined) || '');
}
