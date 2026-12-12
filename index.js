import peggy from "peggy"
import fs from 'node:fs/promises';

const peg = await fs.readFile('MarkPan.peg', 'utf8');
const parser = peggy.generate(peg)

const content = await fs.readFile('MarkPan.mp', 'utf8');
const normalized = content.replaceAll("\r\n", "\n");
const result = parser.parse(normalized);

console.dir(result,{ depth: null });