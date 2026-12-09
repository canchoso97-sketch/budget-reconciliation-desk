export function reconcile(approvedLines, ledger) {
  return approvedLines.map(line => {
    const recorded = Object.hasOwn(ledger, line.id) ? ledger[line.id] : null;
    const difference = recorded === null ? null : recorded - line.approved;
    let finding = 'Match';
    if (difference === null) finding = 'Missing ledger entry';
    else if (difference !== 0) finding = 'Amount differs';
    return { ...line, recorded, difference, finding };
  });
}

function quoteCell(value) {
  return /[,"\r\n]|^[ \t]|[ \t]$/u.test(value)
    ? '"' + value.replaceAll('"', '""') + '"'
    : value;
}

export function reconciliationCsv(rows, notes) {
  const fixed = cents => cents === null ? '' : (cents / 100).toFixed(2);
  const header = 'ID,Budget line,Approved (USD),Ledger (USD),Difference (USD),Finding,Review note';
  const entries = rows.map(row => {
    const note = notes[row.id] ?? '';
    const safeNote = /^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/u.test(note) ? "'" + note : note;
    return [
      row.id, row.label, fixed(row.approved), fixed(row.recorded),
      fixed(row.difference), row.finding, safeNote,
    ].map(quoteCell).join(',');
  });
  return [header, ...entries].join('\r\n') + '\r\n';
}
