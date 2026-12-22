# Three separate decisions

## Tester — does the candidate work?

Start from the approved behavior. Record the candidate identifier, environment, exact command or manual steps, expected result and observation. Exercise the normal entry point, boundaries and relevant regressions. Include failure details and skipped checks. When checks need new files, use temporary fixtures or the approved test paths. Send product fixes to implementation.

## Independent verifier — is the evidence reproducible?

Start with the request and actual changes. Choose an independent probe before reading the tester's conclusions. Reproduce the highest-impact result from a clean state, then examine the test report and investigate disagreements. For an export, parse the downloaded file independently and compare its records to the filtered source. Record new evidence against the same candidate. Route invalid checks to testing and product defects to implementation.

## Requirements auditor — did we deliver what was requested?

Reconstruct the complete list from the original user messages, including later constraints. Compare it to the plan and inspect the actual deliverable. Use one row per requirement.

| Requirement | Delivered behavior or location | Evidence on current candidate | Verdict |
| --- | --- | --- | --- |
| R1 Export only filtered orders | Orders screen, Export action | Download contains the two selected IDs and excludes the third | PASS |

Mark a demonstrated mismatch FAIL and unavailable evidence BLOCKED. Approve only if every row passes. A missing requirement in the plan returns to planning. An implementation gap returns to implementation. A missing observation returns to the stage responsible for producing it. Repeat every downstream review before acceptance.

For user-facing changes, exercise a complete user journey through the normal interface. Record the starting state, action and observable result. When a required journey cannot be exercised, mark it BLOCKED. For non-code deliverables, check the finished artifact against its audience, requested format and source material.
