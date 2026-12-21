# Swarm Agents

Use `swarm-tasks` to split a task across parallel coding agents. The lead assigns file ownership, integrates the changes, runs tests, and reports what passed.

## Install

Open your project in your IDE and run this in its terminal with Node.js 22.20.0 or newer and Git installed.

```sh
npx skills add Ahmerkhan12/Swarm-Agents
```

If prompted, choose your coding agent and installation scope. For a project install targeting a specific agent, run one of these commands.

```sh
# Codex
npx skills add Ahmerkhan12/Swarm-Agents --skill swarm-tasks -a codex -y

# Cursor
npx skills add Ahmerkhan12/Swarm-Agents --skill swarm-tasks -a cursor -y

# Claude Code
npx skills add Ahmerkhan12/Swarm-Agents --skill swarm-tasks -a claude-code -y
```

## Try it

Open a fresh agent chat in the project. In Codex, start the prompt with `$swarm-tasks`. In other editors, select `swarm-tasks` from the agent's skills menu if available, or ask for it by name.

> Use swarm-tasks to add a CSV export to the orders page. Agree on the columns first. Have one agent implement the serializer while another writes tests for commas, quotes, and empty fields. Connect the export button, run the tests, and verify a download through the UI.

Parallel work requires a coding agent that supports and permits subagents. If delegation is unavailable, the lead completes the task directly and reports the limitation.

## Plan a swarm

The [skill](SKILL.md) uses guides for [planning](references/planning.md), [coordination](references/coordination.md), and [verification](references/verification.md). It includes a [sample plan](assets/plan.json) and a dependency-free [Node.js checker](scripts/check-plan.mjs).

From the skill directory, try the sample.

```sh
node scripts/check-plan.mjs assets/plan.json
```

```text
Wave 1: serializer, ui, tests
Wave 2: verify
```

The checker flags conflicting write paths, missing prerequisites and dependency cycles. Your coding assistant handles dispatch and testing. The checker only reads the supplied plan.
