import fs from 'node:fs';

// Compares an agent's answers with the human labels and counts the matches.
// Usage: node score.mjs                     -> the lazy agent, which always says product_bug
//        node score.mjs data/answers.jsonl  -> a real agent: one {"id": "...", "label": "..."} per line
const LABELS = ['product_bug', 'test_bug', 'environment', 'flake'];
const readRows = (file) => fs.readFileSync(file, 'utf8').trim().split('\n').map((line) => JSON.parse(line));

const answersFile = process.argv[2];
const answers = new Map(answersFile ? readRows(answersFile).map((row) => [row.id, row.label]) : []);
const agentSays = (id) => (answersFile ? answers.get(id) ?? 'no answer' : 'product_bug');

// 001 is a practice row, so it does not count. Rows without a real label do not count either.
const results = readRows('data/labels.jsonl')
  .filter((row) => row.id > '001' && LABELS.includes(row.label))
  .map((row) => ({ id: row.id, label: row.label, answer: agentSays(row.id), match: row.label === agentSays(row.id) }));

const count = (rows) => `${rows.filter((row) => row.match).length} of ${rows.length}`;
const percent = Math.round((100 * results.filter((row) => row.match).length) / results.length);

console.log('\nFailure  Your label    Agent says    Match');
for (const r of results) console.log(`${r.id.padEnd(9)}${r.label.padEnd(14)}${r.answer.padEnd(14)}${r.match ? 'yes' : 'no'}`);
console.log(`\nTotal score: ${count(results)} (${percent}%)\n\nScore for each label`);
for (const label of LABELS) {
  const rows = results.filter((row) => row.label === label);
  console.log(`${label.padEnd(14)}${rows.length ? count(rows) : 'no examples yet'}`);
}
