# Swarm Agents

Six different agents take a request from planning to final acceptance. Independent implementation tasks can run in parallel after the plan passes review.

| Stage | Agent | Required output |
| --- | --- | --- |
| 1 | Planner | Requirements, work assignments and acceptance checks |
| 2 | Plan reviewer | Independent approval or corrections |
| 3 | Implementer | Integrated candidate with an identifiable revision |
| 4 | Tester | Test results and observed behavior |
| 5 | Independent verifier | Reproduced results and an additional probe |
| 6 | Requirements auditor | Evidence and verdict for each original requirement |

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

> Use swarm-tasks to add a CSV export to the orders page. Export only filtered rows, preserve quoted text and verify the download in the browser.

The host must support independent subagents for the full workflow. Each stage waits for the preceding stage to pass. A correction invalidates later results. The final auditor checks the original request even if all tests passed.

## Check a run

Copy the [example run](assets/plan.json) to a temporary location and follow the [record format](references/coordination.md). From the skill directory, try the initial state.

```sh
node scripts/check-plan.mjs assets/plan.json
```

The first result is `Next: plan`. After the planner and reviewer pass, the example unlocks two independent implementation assignments. The integration task waits for both. The checker validates recorded order, agent separation, evidence presence write conflicts, prerequisites, matching candidate IDs and evidence for each requirement. Unversioned records retain the original checks. Use the version 2 template for the stronger checks. The host dispatches agents and evaluates their work.

See the [planning guide](references/planning.md) and [verification guide](references/verification.md).

## Design references

- Independent assignments and write ownership follow [OpenAI’s subagent guidance](https://developers.openai.com/codex/subagents/).
- The team size and recovery rules draw on [Anthropic’s multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system) and [Claude Code team coordination](https://code.claude.com/docs/en/agent-teams).
- Resumable records and user-flow checks adapt the practices in [Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents).

## Enterprise projects

Use the [enterprise template](assets/enterprise.json) for a monorepo or coordinated changes across repositories. Configure component owners, write boundaries, required test suites, cross-service checks and external sign-offs using the [enterprise guide](references/enterprise.md).

```sh
# Show the next eligible tasks
node scripts/check-plan.mjs assets/enterprise.json

# Require a complete version 3 record in CI
node scripts/check-plan.mjs run.json --require-enterprise
```

Use `--require-complete` for completion checks with any supported record version. The checker validates recorded evidence. Your CI and approval systems remain responsible for authenticating results and authorizing releases.
