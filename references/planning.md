# Planning parallel work

Start with the behavior the user can observe. For example, an export must open with one row per filtered order and preserve commas and line breaks. Agree on field order, encoding, and the entry point before splitting the work.

| Situation | Start together | Wait for |
| --- | --- | --- |
| New endpoint | Contract review, fixture design, call-site inventory | Stable contract before implementation |
| UI and API with agreed schema | UI with fixtures, backend, independent tests | Both components before end-to-end checks |
| Intermittent failure | Reproduction, read-only log analysis, history review | Evidence before assigning a fix |
| One shared file | One writer, independent reviewer with read-only access | Writer completion before final review |

## Plan format

Each task has a unique string `id`, a `writes` array of project-relative paths and a `dependsOn` array of prerequisite IDs. Empty writes means read-only. Use forward slashes and list generated outputs as well as source files. A directory reserves its descendants. Use explicit paths instead of globs.

The checker treats case differences as conflicts for portability. It permits a handoff between writers when one transitively depends on the other. A reported wave is the earliest possible start given the dependencies. Dispatch fewer tasks if slots or shared resources are limited.
