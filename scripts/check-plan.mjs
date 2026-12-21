import { readFileSync } from "node:fs";

function normalizePath(value) {
  if (typeof value !== "string" || !value.trim() || /[\\:*?\[\]]/.test(value)
      || value.split("/").some(part => !part || part === "." || part === "..")) {
    throw new Error(`Invalid project-relative path: ${value}`);
  }
  return value.toLowerCase();
}

const roles = ["planner", "plan-reviewer", "implementer", "tester", "verifier", "auditor"];

function checkPlan({ tasks, results }) {
  if (!Array.isArray(tasks) || !results || typeof results !== "object" || Array.isArray(results)) {
    throw new Error("Expected a tasks array and a results object");
  }
  const ids = new Set();
  const writers = [];
  for (const { id, role, writes } of tasks) {
    if (typeof id !== "string" || !id.trim() || ids.has(id) || !roles.includes(role)) {
      throw new Error(`Invalid task or duplicate ID: ${id}`);
    }
    ids.add(id);
    if (!Array.isArray(writes) || (writes.length && !["implementer", "tester"].includes(role))) {
      throw new Error(`Invalid write assignment for ${id}`);
    }
    for (const path of writes.map(normalizePath)) {
      for (const owner of writers) {
        if (owner.id === id) continue;
        if (path === owner.path || path.startsWith(owner.path + "/") || owner.path.startsWith(path + "/")) {
          throw new Error(`Write conflict: ${owner.id} and ${id}`);
        }
      }
      writers.push({ id, path });
    }
  }
  for (const id of Object.keys(results)) {
    if (!ids.has(id)) throw new Error(`Unknown result: ${id}`);
  }

  const agents = new Set();
  const pending = [];
  for (const role of roles) {
    const group = tasks.filter(task => task.role === role);
    if (!group.length || (role !== "implementer" && group.length !== 1)) {
      throw new Error(`Invalid number of tasks for ${role}`);
    }
    const waiting = pending.length > 0;
    for (const { id } of group) {
      if (!Object.hasOwn(results, id)) {
        if (!waiting) pending.push(id);
        continue;
      }
      if (waiting) throw new Error(`${id} recorded before ${pending.join(", ")} passed`);
      const { agent, status, evidence } = results[id];
      if (typeof agent !== "string" || !agent.trim() || agents.has(agent.trim())) {
        throw new Error(`${id} requires a distinct agent`);
      }
      agents.add(agent.trim());
      if (typeof evidence !== "string" || !evidence.trim()) throw new Error(`Missing evidence for ${id}`);
      if (status !== "PASS") throw new Error(`Stopped at ${id}: ${status} — ${evidence}`);
    }
  }
  return pending.length ? "Next: " + pending.join(", ") : "All six stages passed";
}

try {
  if (!process.argv[2]) throw new Error("Usage: node check-plan.mjs plan.json");
  const plan = JSON.parse(readFileSync(process.argv[2], "utf8").replace(/^\uFEFF/, ""));
  console.log(checkPlan(plan));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
