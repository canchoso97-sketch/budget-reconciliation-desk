import assert from 'node:assert/strict';
import test from 'node:test';
import { reconciliationCsv, reconcile } from './public/reconciliation.mjs';

test('distinguishes a missing ledger entry from zero and compares integer cents', () => {
  const rows = reconcile([
    { id: 'A', label: 'Repairs', approved: 105 },
    { id: 'B', label: 'Supplies', approved: 50 },
    { id: 'C', label: 'Training', approved: 80 },
    { id: 'D', label: 'Hosting', approved: 50 },
  ], { A: 100, B: 0, D: 50 });

  assert.deepEqual(rows.map(({ finding, difference }) => [finding, difference]), [
    ['Amount differs', -5],
    ['Amount differs', -50],
    ['Missing ledger entry', null],
    ['Match', 0],
  ]);
});

test('exports the finding alongside the note and neutralizes spreadsheet formulas', () => {
  const rows = reconcile([{ id: 'A', label: 'Training, "online"', approved: 250 }], { A: 199 });
  const csv = reconciliationCsv(rows, { A: ' =1+1' });

  assert.equal(csv,
    'ID,Budget line,Approved (USD),Ledger (USD),Difference (USD),Finding,Review note\r\n'
    + 'A,"Training, ""online""",2.50,1.99,-0.51,Amount differs,\' =1+1\r\n');
});

test('exports blanks for the ledger and difference when an entry is missing', () => {
  const rows = reconcile([{ id: 'A', label: 'Training', approved: 250 }], {});
  assert.match(reconciliationCsv(rows, {}), /A,Training,2\.50,,,Missing ledger entry,\r\n$/);
});
