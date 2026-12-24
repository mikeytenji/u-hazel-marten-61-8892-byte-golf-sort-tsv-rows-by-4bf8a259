import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync(process.env.MAKEFUN_INPUT_DIR ?? '/input')[0];
const lines = readFileSync((process.env.MAKEFUN_INPUT_DIR ?? '/input') + '/' + file, 'utf8').slice(0, -1).split('\n');
const key = (line) => line.split('\t')[1].replace(/\d+/g, value => value.padStart(99, 0));
lines.sort((a, b) => key(a)<key(b)?-1:key(b)<key(a));
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR ?? '/output') + '/' + file.slice(0, -2) + 'out', lines.join('\n') + '\n');
