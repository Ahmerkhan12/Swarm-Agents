# Run record

Copy the sample outside the deliverable. Adapt the implementation paths and task IDs. Each task has a unique ID, a role, and an array of project-relative write paths. Reserve an entire directory by naming it without a trailing slash. Use forward slashes and explicit paths. The checker compares paths case-insensitively. Inspect symlinks and shared resources separately.

The six roles have fixed ordering. Only the implementer role may have multiple tasks. Delete the second sample implementer for a single change. For multiple writers, agree on the interface and name one implementer to integrate changes after parallel work finishes. Give tests separate temporary output locations.

After each result add an entry under results keyed by task ID, for example:

```json
"plan": {
  "agent": "planner-17",
  "status": "PASS",
  "evidence": "Plan v1 maps R1 to the filtered export and R2 to a quoted-field round-trip test."
}
```

Use PASS, FAIL or BLOCKED. Record the actual agent identity, plan version or candidate identifier, and evidence or blocker. A missing result is pending. The checker validates the record and prints eligible tasks. The coordinator must check that identities, artifacts and evidence are authentic and current.

If a worker stalls, inspect progress and resolve the blocker. Confirm the old writer has stopped before transferring ownership. Reconcile partial changes. A changed contract goes back through planning and review. Clear downstream results even when the change appears small.
