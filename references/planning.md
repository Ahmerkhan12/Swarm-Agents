# Plan and independently review

The planner maps each user request to a stable ID, observable outcome and proposed check. Identify shared interfaces, existing edits, execution permissions and prerequisites. Give each implementation assignment exclusive paths. Reserve shared files for a single writer.

For example, for a filtered order export, specify which records count, column order and how quoted fields should round-trip. Separate serializer and UI work only once the interface is agreed. If a component needs earlier output, declare its prerequisites in dependsOn. Keep overlapping edits with one writer.

Size the team to the ready work. Keep one implementer for a tightly coupled fix. For independent components, split by stable interfaces, with one writer per component. Give each worker its goal, input revision, allowed paths, acceptance checks, expected output and stopping condition. Reserve shared manifests and generated files for a single writer. Check for shared databases, ports and other resources before running concurrent commands.

The plan reviewer first derives requirements from the original request. Compare them with the planner's list, inspect the workspace and challenge assumptions. Reject a plan that omits a constraint, cannot be tested, or gives different writers overlapping paths. Cite the plan version and precise reason for each requested change. The planner revises it and the reviewer checks the new version before anyone edits the product.
