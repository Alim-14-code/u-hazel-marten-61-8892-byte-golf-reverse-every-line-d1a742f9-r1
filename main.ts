// read the input, solve the problem, print the answer...

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const text = readFileSync(path, 'utf8');
  const answer = text ? text.split('\n').map(l => l.split('').reverse().join('')).join('\n') : '';
  writeFileSync(path.split('in').join('out'), answer ? answer.replace(/\n?$/, '\n') : '');
}
