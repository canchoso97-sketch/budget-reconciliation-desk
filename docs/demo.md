# Demo and Verification

## Desktop

The equipment maintenance row shows a ledger amount of $975.00 against $1,200.00 approved. Saving a review note preserves the −$225.00 difference.

![Desktop layout with the budget table, selected equipment maintenance row, and saved review note](images/review-desktop.png)

## Mobile

The review panel moves below the budget table. In this example, the training line has an approved amount and no ledger entry.

![Mobile layout with the training row selected and its review form below the budget table](images/review-mobile.png)

## Verify the browser flow

1. Follow the [startup instructions](../README.md#run-locally). Confirm that the browser shows four budget lines and two exceptions.
2. Open **Staff training**. Check that the ledger column shows a dash and that the finding says **Missing ledger entry**.
3. Open **Equipment maintenance**, enter a fictional note, and click **Save note**. Reload the page. Check that the note and the original −$225.00 difference are both visible.
4. Click **Export CSV**. In the downloaded `budget-reconciliation-demo.csv`, confirm that the maintenance row contains the finding and the note, and that the training row has empty ledger and difference fields.

The screenshots were captured from the running demo in Chrome. The desktop viewport was 1280 × 800 and the mobile viewport was 390 × 844.
