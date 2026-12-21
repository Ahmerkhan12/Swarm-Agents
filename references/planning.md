# Plan and independently review

The planner maps each user request to a stable ID, observable outcome and proposed check. Identify shared interfaces, existing edits, execution permissions and prerequisites. Give each implementation assignment exclusive paths. Reserve shared files for a single writer.

For example, for a filtered order export, specify which records count, column order and how quoted fields should round-trip. Separate serializer and UI work only once the interface is agreed. If one component needs the other's output first, keep those changes under one implementer or run a separate complete workflow for the dependent feature.

The plan reviewer first derives requirements from the original request. Compare them with the planner's list, inspect the workspace and challenge assumptions. Reject a plan that omits a constraint, cannot be tested, or gives different writers overlapping paths. Cite the plan version and precise reason for each requested change. The planner revises it and the reviewer checks the new version before anyone edits the product.
