# Dispatch and recovery

Give each worker the smallest context that lets it make decisions independently. Include the target behavior, existing constraints, allowed paths, shared interface, commands it may run, and expected evidence.

> Implement CSV serialization in src/export.ts. Accept the agreed ordered columns. Preserve commas, quotes and multiline fields. Leave the UI and fixtures to their owners. Return changed paths, commands with outcomes, and unresolved decisions.

Give the test author only the public contract and representative inputs. Ask for edge cases and expected outputs before showing the implementation.

## When work overlaps

- In a shared checkout, inspect the starting diff and preserve existing edits. Reserve dependency manifests and lockfiles for one writer. Give parallel test runs distinct ports, databases and output paths.
- If a contract changes, pause affected assignments and send the revised contract to each consumer. Recheck completed work against it.
- If an agent stalls, inspect its progress and resolve the concrete blocker. Confirm it has stopped before transferring ownership. Inspect partial changes before resuming.
- If two findings disagree, reproduce the smallest disputed case. Use the result to decide which dependent work needs revision.
