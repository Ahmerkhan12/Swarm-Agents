import { readFileSync } from "node:fs";

function normalizePath(value) {
  if (typeof value !== "string" || !value.trim() || /[\\:*?\[\]]/.test(value)
      || value.split("/").some(part => !part || part === "." || part === "..")) {
    throw new Error(`Invalid project-relative path: ${value}`);
  }
  return value.toLowerCase();
}

function checkPlan({ tasks }) {
  if (!Array.isArray(tasks) || !tasks.length) throw new Error("Expected a nonempty tasks array");
  const byId = new Map();
  for (const { id, writes, dependsOn } of tasks) {
    if (typeof id !== "string" || !id.trim() || byId.has(id)) {
      throw new Error(`Missing or duplicate task ID: ${id}`);
    }
    if (!Array.isArray(writes) || !Array.isArray(dependsOn)) {
      throw new Error(`${id} needs writes and dependsOn arrays`);
    }
    byId.set(id, { id, paths: writes.map(normalizePath), dependsOn });
  }

  const completed = new Map();
  const visiting = new Set();
  function visit(id) {
    if (completed.has(id)) return completed.get(id);
    if (!byId.has(id)) throw new Error(`Unknown dependency: ${id}`);
    if (visiting.has(id)) throw new Error(`Dependency cycle at ${id}`);
    visiting.add(id);
    const ancestors = new Set();
    let wave = 1;
    for (const dependency of byId.get(id).dependsOn) {
      const previous = visit(dependency);
      ancestors.add(dependency);
      for (const ancestor of previous.ancestors) ancestors.add(ancestor);
      wave = Math.max(wave, previous.wave + 1);
    }
    visiting.delete(id);
    const result = { ancestors, wave };
    completed.set(id, result);
    return result;
  }

  const owners = [];
  for (const { id, paths } of byId.values()) {
    const current = visit(id);
    for (const path of paths) {
      for (const owner of owners) {
        if (owner.id === id || current.ancestors.has(owner.id) || visit(owner.id).ancestors.has(id)) continue;
        if (path === owner.path || path.startsWith(owner.path + "/") || owner.path.startsWith(path + "/")) {
          throw new Error(`Write conflict: ${owner.id} (${owner.path}) and ${id} (${path})`);
        }
      }
      owners.push({ id, path });
    }
  }
  const waves = [];
  for (const [id, { wave }] of completed) {
    waves[wave - 1] ??= [];
    waves[wave - 1].push(id);
  }
  return waves;
}

try {
  if (!process.argv[2]) throw new Error("Usage: node check-plan.mjs plan.json");
  const waves = checkPlan(JSON.parse(readFileSync(process.argv[2], "utf8").replace(/^\uFEFF/, "")));
  waves.forEach((ids, index) => console.log(`Wave ${index + 1}: ${ids.join(", ")}`));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
