# Module Reference

## Data flow

The browser loads the page shell, sample data, and reconciliation module from the local web server. The reconciliation runs in the browser. Review notes are stored in that browser's local storage, and CSV export creates a download from the current findings and saved notes.

    Approved budget and ledger → Reconcile by budget line ID → Findings
    Findings and saved notes → Review interface and CSV export

## Reconciliation and export

**File** `public/reconciliation.mjs`

`reconcile(approvedLines, ledger)` accepts an array of approved items with `id`, `label`, and `approved` fields, plus an object that maps budget line IDs to ledger amounts. Both sources express amounts as integer cents. The approved list determines which rows appear. Each row includes the ledger amount and the difference calculated as ledger minus approved. A missing ledger key produces `null` for both fields. A recorded zero remains a numeric value.

`reconciliationCsv(rows, notes)` emits amounts with two decimal digits and leaves missing amounts blank. It escapes quotes, commas, and line breaks in cells. It also prefixes potentially formula-like review notes with an apostrophe so spreadsheets treat the note as text.

## Browser controller and sample data

**File** `public/app.mjs`

The controller defines four fictional budget lines and the corresponding ledger entries. It renders the findings, selects the first exception on launch, and updates the review panel when a line is selected. The note form is available for exception rows.

Saved notes use the key `budget-reconciliation-demo.notes.v1` and are scoped to the current browser origin. Each note is keyed by budget line ID. Submitting a note updates the review record while keeping the original finding visible. CSV export includes saved notes. An unsaved draft is discarded when switching rows or reloading the page.

## Page structure

**File** `public/index.html`

The page contains a budget table, a review form, and an export button. It supplies column headers and form labels, and identifies the save status as a live region. The JavaScript controller fills in the budget rows and selected case.

## Layout and styles

**File** `public/style.css`

The desktop layout places the review panel alongside the table. Smaller viewports stack the two sections. The styles define keyboard focus indicators, use tabular numerals for amounts, and pair status colors with text labels.

## Automated tests

**File** `test_reconciliation.mjs`

The Node.js test runner verifies integer-cent differences, matches, zero versus missing ledger amounts, CSV quoting, and formula-like review notes. Run the suite from the repository root.

    node --test test_reconciliation.mjs

See the [demo guide](demo.md) for browser and download checks.
