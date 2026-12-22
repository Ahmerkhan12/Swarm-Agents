import { readFileSync } from "node:fs";

import {
  validateScope, validateSnapshot, validateEnterpriseResult, validateApprovals
} from "./enterprise.mjs";

function normalizePath(value) {
  if (typeof value !== "string" || !value.trim() || /[\\:*?\[\]]/.test(value)
      || value.split("/").some(part => !part || part === "." || part === "..")) {
    throw new Error(`Invalid project-relative path: ${value}`);
  }
  return value.toLowerCase();
}

const roles = ["planner", "plan-reviewer", "implementer", "tester", "verifier", "auditor"];

function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function dependenciesFor(tasks) {
  const dependencies = new Map();
  const implementations = new Set(tasks.filter(t => t.role === "implementer").map(t => t.id));
  for (const { id, role, dependsOn = [] } of tasks) {
    if (!Array.isArray(dependsOn) || dependsOn.some(parent =>
      role !== "implementer" || !implementations.has(parent))) {
      throw new Error(`Invalid implementation dependency for ${id}`);
    }
    dependencies.set(id, dependsOn);
  }
  const visiting = new Set();
  const done = new Set();
  function visit(id) {
    if (done.has(id)) return;
    if (visiting.has(id)) throw new Error(`Dependency cycle at ${id}`);
    visiting.add(id);
    for (const parent of dependencies.get(id)) visit(parent);
    visiting.delete(id);
    done.add(id);
  }
  for (const id of implementations) visit(id);
  return dependencies;
}

function validateEvidence(run, task, result) {
  const { role, id } = task;
  if (result.planVersion !== run.planVersion) throw new Error(`Stale plan for ${id}`);
  if (["tester", "verifier", "auditor"].includes(role)) {
    if (!hasText(run.candidate) || result.candidate !== run.candidate) {
      throw new Error(`Missing or stale candidate for ${id}`);
    }
  }
  if (role === "auditor") {
    for (const key of Object.keys(run.requirements)) {
      const row = result.coverage?.[key];
      if (row?.status !== "PASS" || !hasText(row.evidence)) {
        throw new Error(`Missing passing evidence for ${key}`);
      }
    }
  }
}

function checkPlan(run) {
  const { tasks, results, version = 1, requirements } = run;
  if (![1, 2, 3].includes(version)) throw new Error("Unsupported run version");
  if (version >= 2) {
    if (!hasText(run.planVersion) || !requirements || typeof requirements !== "object"
        || Array.isArray(requirements) || !Object.keys(requirements).length
        || Object.entries(requirements).some(([key, value]) => !hasText(key) || !hasText(value))) {
      throw new Error("Provide a plan version and numbered requirements");
    }
  }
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

  if (version === 3) validateScope(run, normalizePath);
  const dependencies = dependenciesFor(tasks);
  const agents = new Set();
  const pending = [];
  for (const role of roles) {
    const group = tasks.filter(task => task.role === role);
    if (!group.length || (role !== "implementer" && group.length !== 1)) {
      throw new Error(`Invalid number of tasks for ${role}`);
    }
    const waiting = pending.length > 0;
    for (const task of group) {
      const { id } = task;
      const unmet = dependencies.get(id).filter(parent => results[parent]?.status !== "PASS");
      if (!Object.hasOwn(results, id)) {
        if (!waiting && !unmet.length) pending.push(id);
        continue;
      }
      if (waiting) throw new Error(`${id} recorded before ${pending.join(", ")} passed`);
      if (unmet.length) throw new Error(`${id} requires ${unmet.join(", ")}`);
      const { agent, status, evidence } = results[id];
      if (typeof agent !== "string" || !agent.trim() || agents.has(agent.trim())) {
        throw new Error(`${id} requires a distinct agent`);
      }
      agents.add(agent.trim());
      if (typeof evidence !== "string" || !evidence.trim()) throw new Error(`Missing evidence for ${id}`);
      if (status !== "PASS") throw new Error(`Stopped at ${id}: ${status} — ${evidence}`);
      if (version >= 2) validateEvidence(run, task, results[id]);
      if (version === 3) validateEnterpriseResult(run, role, results[id]);
    }
    if (version >= 2 && role === "implementer" && !pending.length && !hasText(run.candidate)) {
      throw new Error("Record the integrated candidate before testing");
    }
    if (version === 3 && role === "implementer" && !pending.length) validateSnapshot(run);
  }
  if (version === 3 && !pending.length) validateApprovals(run);
  return pending;
}

try {
  const [, , file, mode, ...extra] = process.argv;
  if (!file || (mode !== undefined && !["--require-complete", "--require-enterprise"].includes(mode)) || extra.length) {
    throw new Error("Usage: node check-plan.mjs plan.json [--require-complete|--require-enterprise]");
  }
  const plan = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  if (mode === "--require-enterprise" && plan.version !== 3) {
    throw new Error("Enterprise checks require a version 3 run");
  }
  const pending = checkPlan(plan);
  if (pending.length && mode) {
    throw new Error("Incomplete run. Next: " + pending.join(", "));
  }
  console.log(pending.length ? "Next: " + pending.join(", ") : "All six stages passed");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
