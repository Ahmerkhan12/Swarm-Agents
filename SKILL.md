---
name: swarm-tasks
description: Run a six-agent workflow for planning, independent plan review, parallel implementation, testing, independent reverification, and final acceptance against the original requirements. Use for swarm requests or work requiring separate agent reviews.
---

# Swarm tasks

Act as coordinator. Retain the original request, subsequent clarifications and workspace rules verbatim. Dispatch six distinct agent identities in order, with fresh context for each reviewer. Use native delegation. Release finished agents between stages when slots are limited. Never assign two roles to the same identity. If independent delegation is unavailable, disclose the gap and keep affected stages unverified.

For multi-service projects, required CI checks or change approvals, use the [enterprise workflow](references/enterprise.md) and [enterprise template](assets/enterprise.json) in place of the standard template. Discover local policies before assigning work. Separate implementation acceptance from production authorization.

## Dispatch in order

1. **Planner** reads the request and workspace. Return numbered requirements, acceptance checks, dependencies, proposed write paths and a plan version. Follow [planning](references/planning.md).
2. **Plan reviewer** independently compares the plan to the original request and workspace. Check missing requirements, feasibility, overlap and testability. Return PASS for a specific plan version or list concrete corrections. Start implementation only after PASS.
3. **Implementer** executes the approved plan. Dispatch only ready assignments, up to the available slots. Use one writer per path and queue dependent assignments. Integrate all changes into one candidate and report the exact revision or snapshot, diff and known gaps. Follow [coordination](references/coordination.md).
4. **Tester** derives cases from the request, exercises the integrated candidate, and records commands, expected and observed results. Include edge cases and regressions. Keep product edits with implementers.
5. **Independent verifier** inspects the same candidate, reproduces important results independently and probes a missed failure mode. Return a separate verdict backed by observations.
6. **Requirements auditor** reads the original request and clarifications first. Compare every requested outcome and constraint with the final deliverable and evidence. Require a per-requirement verdict before acceptance. Follow [verification](references/verification.md) for stages 4–6.

## Control handoffs

Use [the run template](assets/plan.json) in a private, resumable workspace outside the deliverable. Record the original requirement IDs, plan version, dependencies and integrated candidate as described in [run records](references/coordination.md). Give each worker only the context it needs. Checkpoint exact agent IDs and evidence after each assignment. On resume compare the actual files and request to the checkpoint before trusting prior results. With Node available, run `node "<skill-directory>/scripts/check-plan.mjs" "<run-file>"` before dispatch. Dispatch only the reported next stage. Without Node apply the same rules manually.

A failed or blocked check stops forward dispatch. Use [recovery steps](references/coordination.md#recovery) to correct it. A stage passes only when all its assignments pass. On failure route the finding back to its owner. Clear that stage and all later results before resuming. Reapprove changed plans. Retest changed candidates. Preserve previous evidence separately. Stop on a concrete blocker when no authorized recovery remains. Report success only after final acceptance, including the tested revision, checks and any limitations.
