import fs from 'node:fs';
import readline from 'node:readline/promises';

// Usage: node label.mjs            -> next unlabelled failure
//        node label.mjs 004        -> one specific failure
const FILE = 'data/labels.jsonl';
const LABELS = ['product_bug', 'test_bug', 'environment', 'flake'];

const [id, givenLabel, givenVerdict] = process.argv.slice(2);
const rows = fs.readFileSync(FILE, 'utf8').trim().split('\n').map((line) => JSON.parse(line));
const row = rows.find((r) => (id ? r.id === id : r.label === 'TODO'));
if (row === undefined) {
  console.log('Nothing to label.');
  process.exit();
}

const terminal = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = async (question) => {
  let answer = '';
  while (answer === '') answer = (await terminal.question(`${question}\n> `)).trim();
  return answer.replace(/\.$/, '');
};

console.log(`\nFailure ${row.id}: ${row.test}\nEvidence: data/failures/${row.id}.md\n`);
let label = givenLabel;
while (LABELS.includes(label) === false) label = await ask(`Label (${LABELS.join(', ')})?`);
const verdict = givenVerdict ?? (await ask('What went wrong?'));
const proof = await ask(`How do you know it is ${label} and not something else?`);
terminal.close();

row.label = label;
row.reason = `${verdict}. ${proof}.`;
fs.writeFileSync(FILE, rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
console.log(`\nSaved:\n${JSON.stringify(row)}`);
