import { reconcile, reconciliationCsv } from './reconciliation.mjs';

const approvedLines = [
  { id: 'DEMO-01', label: 'Office supplies', approved: 85000 },
  { id: 'DEMO-02', label: 'Equipment maintenance', approved: 120000 },
  { id: 'DEMO-03', label: 'Staff training', approved: 46000 },
  { id: 'DEMO-04', label: 'Online services', approved: 27500 },
];
const ledger = { 'DEMO-01': 85000, 'DEMO-02': 97500, 'DEMO-04': 27500 };
const rows = reconcile(approvedLines, ledger);
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const money = cents => cents === null ? '—' : currency.format(cents / 100);
const byId = id => document.getElementById(id);
const form = byId('review-form');
const note = byId('review-note');
const feedback = byId('feedback');
const storageKey = 'budget-reconciliation-demo.notes.v1';
let notes = {};
let selected;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  notes = Object.fromEntries(rows.flatMap(({ id }) => (
    typeof saved?.[id] === 'string' ? [[id, saved[id]]] : []
  )));
} catch {
  // The sample remains usable if browser storage is disabled or invalid.
}

const findings = rows.filter(row => row.difference !== 0);
byId('summary').textContent = rows.length + ' budget lines · ' + findings.length + ' exceptions';
const buttons = new Map();

function selectLine(row) {
  selected = row;
  for (const [id, button] of buttons) {
    const active = id === row.id;
    button.setAttribute('aria-pressed', String(active));
    button.closest('tr').classList.toggle('selected', active);
  }

  byId('selected-line').textContent = row.label;
  byId('detail').textContent = row.difference === null
    ? money(row.approved) + ' approved. There is no ledger entry for ' + row.id + '.'
    : 'Ledger minus approved is ' + money(row.difference) + ' for ' + row.id + '.';
  form.hidden = row.difference === 0;
  note.value = notes[row.id] ?? '';
  feedback.textContent = notes[row.id] ? 'Review note saved.' : '';
}

for (const row of rows) {
  const tr = document.createElement('tr');
  const cell = (...args) => {
    const td = document.createElement('td');
    td.append(...args);
    tr.append(td);
    return td;
  };
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'line-button';
  button.textContent = row.label;
  button.addEventListener('click', () => selectLine(row));
  buttons.set(row.id, button);
  const lineId = document.createElement('small');
  lineId.textContent = row.id;
  cell(button, lineId);
  cell(money(row.approved)).className = 'amount';
  cell(money(row.recorded)).className = 'amount';
  const tag = document.createElement('span');
  tag.className = row.difference === 0 ? 'finding matched' : 'finding exception';
  tag.textContent = row.finding;
  cell(tag);
  byId('budget-lines').append(tr);
}

selectLine(findings[0]);
note.addEventListener('input', () => { feedback.textContent = ''; });

form.addEventListener('submit', event => {
  event.preventDefault();
  const value = note.value.trim();
  if (!value) {
    feedback.textContent = 'Enter a review note before saving.';
    note.focus();
    return;
  }

  const updated = { ...notes, [selected.id]: value };
  try {
    localStorage.setItem(storageKey, JSON.stringify(updated));
    notes = updated;
    feedback.textContent = 'Review note saved.';
  } catch {
    feedback.textContent = 'Browser storage is unavailable. Copy your note before leaving.';
  }
});

byId('export').addEventListener('click', () => {
  const blob = new Blob([reconciliationCsv(rows, notes)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'budget-reconciliation-demo.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
});
