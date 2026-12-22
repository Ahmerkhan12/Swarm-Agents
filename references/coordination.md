# Run records

Copy [plan.json](../assets/plan.json) to a private working directory. Only the coordinator updates the record. Keep the previous checkpoint until the replacement passes validation. Preserve failed reports separately. Avoid credentials and raw private data in evidence.

## Scheduling

Keep one task per role except implementation. Use unique IDs and project-relative write paths with forward slashes. A directory reserves its descendants. Inspect symlinks separately. For one writer, replace the three example implementation tasks with one. For more writers, use `dependsOn` only between implementation tasks. The sample releases serializer and ui together, then connect. The coordinator tracks active workers so a pending ID is never dispatched twice. If only one slot is free, run one ready task and queue the rest.

## Handoffs

Set the top-level planVersion and requirements before review. Each result is keyed by task ID. Record the actual worker identity, status, evidence and planVersion. A missing entry is pending. An example entry inside results follows.

```json
{
  "review": {
    "agent": "reviewer-17",
    "status": "PASS",
    "planVersion": "v1",
    "evidence": "Checked both requirements, the CSV contract, and exclusive paths."
  }
}
```

After integration, record candidate at the top level using an exact commit or stable snapshot ID that includes uncommitted changes. Tester, verifier and auditor must each report that same candidate. The auditor also records a coverage entry for every requirement.

```json
{
  "accept": {
    "agent": "auditor-42",
    "status": "PASS",
    "planVersion": "v1",
    "candidate": "snapshot-3",
    "evidence": "Compared the downloaded CSV against both requirements.",
    "coverage": {
      "R1": {"status": "PASS", "evidence": "Only the two filtered order IDs appeared."},
      "R2": {"status": "PASS", "evidence": "Reparsed fields matched the original commas and quotes."}
    }
  }
}
```

## Recovery

- On FAIL, send the reproducer to its owner. Archive and clear that result and affected downstream records. A plan change requires a new planVersion, clearing all results and candidate, then fresh review. For a product fix clear all implementation and later results, clear candidate, and have unchanged owners reconfirm their outputs before reintegration.
- On BLOCKED, identify the missing input or tool. Retry a transient failure once after checking for partial effects. Confirm a stalled writer has stopped before reassignment. If the same failure persists, change the approach or report the blocker. Never repeat an external mutation without checking its outcome.
- On resume, check the current request, working tree and active workers. Recheck the integrated snapshot against candidate. Invalidate stale results before dispatch. If only test evidence was missing, resume at testing with the same candidate.
- Exit code 1 stops dispatch. A missing candidate requires recording the actual integrated snapshot. A failing or blocked result requires recovery. A passing record still needs human-readable evidence that matches the actual work.
