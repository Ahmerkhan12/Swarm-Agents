---
name: swarm-tasks
description: Coordinate parallel coding agents to complete multi-part work, test changes, and deliver a verified result. Use when the user asks to swarm, delegate, or run independent workstreams in parallel.
---

# Swarm tasks

Keep the lead responsible for the full deliverable, integration, and final verification.

1. **Find independent work.** Inspect the task and relevant workspace instructions. Split by outcome and dependency. Parallelize work with stable inputs, such as separate components, independent investigations, or test design against an agreed behavior. Keep tightly coupled edits together. Use only as much concurrency as helps.
2. **Set ownership before spawning.** Give each agent a concrete outcome, relevant context, acceptance criteria, and exclusive write paths or a read-only assignment. Assign shared contracts and integration files to one owner. When edits must overlap, sequence them or use isolated worktrees with explicit integration ownership. Assume agents share the workspace unless isolation has been established.
3. **Run the work.** Use native delegation tools to spawn authorized agents for ready assignments within the available slots. Tell each agent what to return: changed paths or findings, checks and outcomes, and any blockers. The lead should work on a separate ready assignment while agents run. When delegation is unavailable, complete the work directly and report that limitation.
4. **Integrate as results arrive.** Check actual changes and evidence against the assignment. Reconcile conflicting findings, resolve integration issues, and sequence dependent work after its prerequisites. If an agent is blocked, resolve the blocker, narrow or reassign the work, or take it over. Before taking over write paths, ensure the previous writer has stopped.
5. **Verify the combined result.** Run targeted checks during development and appropriate integrated checks after combining changes. Give an independent reviewer the requirements and integrated artifact when that adds confidence. Fix failures and rerun affected checks. Use separate test environments when concurrent checks would contend for shared state.
6. **Close against the original request.** Confirm every requested outcome, state which checks actually ran and their results, and identify any remaining gaps.

Example: For a CSV export, agree on columns and escaping rules first. Assign one agent the serializer, another the export UI using the agreed interface, and a third independent test cases. The lead connects the pieces and runs an export through the normal user flow.
