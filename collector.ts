import fs from 'node:fs';
import type { FullConfig, Reporter, Suite } from '@playwright/test/reporter';

const LABELS = 'data/labels.jsonl';
const FAILURES = 'data/failures';

// Turns every failed test into one evidence file and one unlabelled row.
export default class Collector implements Reporter {
  private suite?: Suite;

  onBegin(_config: FullConfig, suite: Suite) {
    this.suite = suite;
  }

  onEnd() {
    fs.mkdirSync(FAILURES, { recursive: true });
    const text = fs.existsSync(LABELS) ? fs.readFileSync(LABELS, 'utf8').trim() : '';
    const rows = text ? text.split('\n').map((line) => JSON.parse(line)) : [];

    for (const test of this.suite?.allTests() ?? []) {
      const failed = test.results.find((r) => r.status === 'failed' || r.status === 'timedOut');
      const evidence = failed?.attachments.find((a) => a.name === 'error-context')?.path;
      if (evidence === undefined) continue;

      const [, , file, title] = test.titlePath();
      const store = new URL(test.parent.project()?.use.baseURL ?? 'http://unknown').hostname.split('.')[0];
      const name = `tests/${file} > ${title}`;
      if (rows.some((row) => row.test === name && row.store === store)) continue;

      const id = String(rows.length + 1).padStart(3, '0');
      const attempts = test.results.map((r) => r.status).join(', ');
      fs.writeFileSync(`${FAILURES}/${id}.md`, `# Attempts\n\n${attempts}\n\n${fs.readFileSync(evidence, 'utf8')}`);
      rows.push({ id, test: name, store, label: 'TODO', reason: 'TODO' });
      console.log(`collected ${id}: ${name}`);
    }
    fs.writeFileSync(LABELS, rows.map((row) => JSON.stringify(row)).join('\n') + '\n');
  }
}
