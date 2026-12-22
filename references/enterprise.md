# Enterprise workflow

Use a private copy of [the version 3 template](../assets/enterprise.json). Retain the six roles and [handoff rules](coordination.md). Tailor the example to the project before the planner submits it.

## Discover the scope

1. Inspect the relevant repository instructions, ownership files, build manifests, CI jobs, deployment policies and acceptance criteria. Record affected callers and downstream consumers, including older clients. Confirm unknown mandatory checks with the responsible owner.
2. Give each affected component a unique key, owner, nonoverlapping root and required check names. For several repositories use stable checkout aliases under a common workspace. For a single repository with root-level files, model affected folders and individual root files as separate roots or use the repo directory name relative to its parent. Inspect symlinks and actual diffs against the declared scope.
3. Map project checks to existing commands or CI jobs. Examples include compatibility tests for API changes, migration rehearsals with recovery for schema changes, and browser or device journeys for user-facing changes. For shared infrastructure isolate test environments and sequence access to shared resources.
4. Include integrationChecks for cross-component behavior. Use requiredApprovals for external sign-offs required to accept this change. Use an empty list where none apply. The reviewer compares these lists with authoritative project policy. A changed scope, approval list or required check triggers replanning.

## Integrate and verify

After all writers finish, record an immutable revision per component and a candidate ID for the complete set. Include local changes in a snapshot if they are outside the commit. Verify the deployed test environment matches those revisions. A changed revision invalidates test, verification, audit and approval evidence.

Add the following fields to the tester's normal result. Replace example identifiers and observations with actual evidence.

```json
{
  "revisions": {"orders": "orders-91", "portal": "portal-42"},
  "checks": {
    "orders": {
      "unit": {"status": "PASS", "evidence": "CI job 101, 84 tests passed"},
      "backward-compatibility": {"status": "PASS", "evidence": "Prior client parsed the new response"}
    },
    "portal": {
      "build": {"status": "PASS", "evidence": "CI job 102, production build succeeded"},
      "browser-flow": {"status": "PASS", "evidence": "Status visible on the order page"}
    }
  },
  "integration": {
    "portal-orders-contract": {"status": "PASS", "evidence": "Portal displayed the status returned by orders"}
  }
}
```

The verifier supplies revisions and independent integration results using fresh observations. The auditor supplies revisions and per-requirement coverage. Every result still needs its own worker ID, planVersion, status and evidence. The final three roles must also name the candidate.

## Approval and CI

For each required external approval, confirm the decision in the organization's system and record an entry under approvals. Use a reference that authorized reviewers can retrieve.

```json
{
  "change-review": {
    "reviewer": "change-owner-17",
    "status": "PASS",
    "evidence": "Approved change ticket CHG-123",
    "planVersion": "orders-v1",
    "candidate": "release-8",
    "revisions": {"orders": "orders-91", "portal": "portal-42"}
  }
}
```

Run the checker without flags to find ready assignments. For a final CI check, use a trusted copy of the checker with the run record.

```sh
node scripts/check-plan.mjs run.json --require-enterprise
```

This mode exits unsuccessfully on incomplete runs, older formats and invalid evidence records. The checker validates declarations. CI and the organization's review system must independently verify identities, required policy, test artifacts and approval authenticity. Keep the authoritative policy outside agent control.

If rollout is requested, identify the responsible owner, rollout order, rollback or forward recovery procedure, success metrics and stop conditions. Use the organization's authorization process before production changes. Report delivery readiness separately from deployment status.
