#!/usr/bin/env node
// Falla si algún test usa .skip / .only / .todo (o sus alias x/f). Corre en CI.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = ['src', 'scripts', 'pantallas'];
const PATTERN = /\b(?:it|test|describe|suite)\s*\.\s*(?:skip|only|todo|skipIf|runIf)\b|\b(?:xit|xdescribe|fit|fdescribe)\s*\(/;

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (/\.(test|spec)\.(t|j|mj)sx?$/.test(name)) yield p;
  }
}

const bad = [];
for (const root of ROOTS) {
  for (const f of files(root)) {
    readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      if (PATTERN.test(line)) bad.push(`${f}:${i + 1}: ${line.trim()}`);
    });
  }
}
if (bad.length) {
  console.error('Tests salteados o enfocados (no se permiten):\n' + bad.join('\n'));
  process.exit(1);
}
console.log('OK: ningún test con .skip/.only/.todo');
