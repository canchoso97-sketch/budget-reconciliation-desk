# Budget Reconciliation Desk

A browser-based demo for budget analysts who need to compare an approved budget with a ledger, investigate exceptions, and document their review for follow-up. It uses a built-in fictional dataset with four budget lines.

![Desktop view showing an equipment maintenance discrepancy and a saved sample note](docs/images/review-desktop.png)

## What it demonstrates

- Comparison by budget line ID using integer cents, with separate outcomes for matches, amount differences, and missing ledger entries.
- Review notes saved in the current browser. The finding remains visible after a note is saved.
- CSV export that includes financial findings and review notes, with spreadsheet formula prefixes neutralized in notes.

Built as a standalone portfolio example with Codex. The budget lines, amounts, and review notes shown here are fictional.

## Run locally

Use Python 3.12 and a modern browser. The demo uses HTML, CSS, JavaScript modules, browser local storage, and Python's standard library for local serving. There are no packages to install, credentials to configure, or build steps.

From this directory, run the command below and open [the demo in your browser](http://127.0.0.1:8767).

    python -m http.server 8767 --bind 127.0.0.1 --directory public

On Windows, use `py -3` in place of `python` if that is how your Python installation is configured. Press Ctrl+C to stop the server.

To run the reconciliation and CSV tests, use Node.js 22 or later.

    node --test test_reconciliation.mjs

## 60-second walkthrough

1. Show the approved budget and ledger amounts. Point out the missing training entry.
2. Select **Equipment maintenance**. The ledger records $975.00 against $1,200.00 approved, a difference of −$225.00.
3. Record a fictional explanation, save the note, and reload. The review note persists and the original discrepancy is still visible.
4. Click **Export CSV** and open the downloaded file to show the amounts, finding, and note together.

## Documentation

- [Demo walkthrough, mobile screenshot, and verification checks](docs/demo.md)
- [Module reference and data flow](docs/modules.md)
