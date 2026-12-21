# Swarm Agents

`$swarm-tasks` is a Codex skill for getting several agents to work on one task in parallel. The lead splits the work, assigns each file to one writer, integrates the results, and runs checks on the combined changes.

## Install

Clone this repository and copy the [swarm-tasks](swarm-tasks/SKILL.md) folder into your Codex skills directory. With the default Codex location, the installed file is `~/.codex/skills/swarm-tasks/SKILL.md`.

In PowerShell, run the following from a directory where you want to keep the clone.

```powershell
git clone https://github.com/Ahmerkhan12/Swarm-Agents.git
New-Item -ItemType Directory -Force -Path "$HOME/.codex/skills" | Out-Null
Copy-Item -Recurse -Path ./Swarm-Agents/swarm-tasks -Destination "$HOME/.codex/skills/"
```

## Try it

Start a new Codex session in your project and try this prompt.

> $swarm-tasks Add CSV export to the orders page. Agree on the columns first. Have one agent implement the serializer while another writes independent tests for commas, quotes, and empty fields. Connect the export button, run the tests, and verify a download through the UI.

Parallel execution requires a Codex session with subagents enabled. When delegation is unavailable, the lead completes the work directly and reports the limitation.
