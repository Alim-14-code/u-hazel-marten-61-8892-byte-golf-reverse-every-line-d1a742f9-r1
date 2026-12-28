// read the input, solve the problem, print the answer

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR || '/input';

for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const text = readFileSync(path, 'utf8');
  const answer = text ? [...text].reverse().join('').split('\n').reverse().join('\n').replace(/\n?$/, '\n') : '';
  writeFileSync(path.split('in').join('out'), answer);
}
