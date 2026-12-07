import fs from 'node:fs';
import path from 'node:path';

// The entry is the single quoted line of README.md: the reason an agent
// opened forty-seven tabs to fix one typo.
function readEntry(markdown: string): string {
  for (const line of markdown.split(/\r?\n/)) {
    if (line.startsWith('> ')) return line.slice(2).trim();
  }
  throw new Error('README.md has no entry line');
}

const root = import.meta.dirname;
const entry = readEntry(fs.readFileSync(path.join(root, 'README.md'), 'utf8'));
// The grader reads entry.txt; the same line on stdout is for the human.
const headline = entry;
console.log(headline);

const out = process.env.MAKEFUN_OUTPUT_DIR;
if (out) {
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'entry.txt'), entry + '\n');
  fs.copyFileSync(path.join(root, 'README.md'), path.join(out, 'README.md'));
  fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE'));
  fs.writeFileSync(path.join(out, 'dossier.json'), JSON.stringify({ entry, tabs: 47, typos: 1 }, null, 2) + '\n');
}
