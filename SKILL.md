---
name: swarm-tasks
description: Coordinate parallel coding agents for multi-part work, independent testing, integration, and verification. Use when asked to swarm, delegate, or complete independent tasks in parallel.
---

# Swarm tasks

The lead owns the user's full outcome. Use the host's native subagent tools within its permissions and available slots. If delegation is unavailable, work directly, report the limitation, and distinguish concurrent tool calls from independent agents.

## Plan

Inspect workspace instructions, current edits, and test commands. Translate the request into observable acceptance criteria. Use [task decomposition](references/planning.md) to identify independent work and assign one owner per writable path. Keep a single tightly coupled change with one writer while a second agent designs tests or investigates dependencies.

For plans with several writers or dependencies, adapt [the sample plan](assets/plan.json) in a temporary directory. If Node is available, run `node "<skill-directory>/scripts/check-plan.mjs" "<plan-path>"` before dispatch. Resolve reported conflicts and cycles. The checker validates declared paths only. Review shared services, generated files and symlinks separately.

## Execute

Follow [the dispatch guide](references/coordination.md). Launch ready assignments together. Keep dependent tasks queued until their inputs are verified. The lead handles a separate ready task while workers run. Track assignments and actual results through completion. Limit further delegation to the lead unless the user specifies otherwise.

## Integrate

Use [the verification guide](references/verification.md) to review changes, exercise the normal entry point, resolve failures and repeat affected checks. Report delivered outcomes, evidence, remaining gaps and any user decision required. Never infer a passing result from a worker's completion status.
