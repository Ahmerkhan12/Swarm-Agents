# Integration and testing

1. Record the baseline for affected checks when practical. Match each requested behavior to a test or reproducible manual observation.
2. Inspect the actual diff for missing files, accidental edits, and mismatched assumptions across boundaries. Integrate prerequisites before consumers.
3. Run focused checks for changed components, then the relevant project checks against the combined state. Exercise the normal entry point. For CSV export, download a filtered result and parse it back to check columns, row count, embedded quotes and newlines.
4. For failures, record the failing input and expected versus actual outcome. Assign one owner to the correction. Rerun the reproducer and affected integration checks after the fix.
5. Report which checks passed, failed or could not run. Include the reason and impact for each gap. Keep unrelated baseline failures distinct from regressions.

For research or document tasks, replace code checks with source verification, consistency checks across contributions, and a final read against the intended audience and deliverable.
