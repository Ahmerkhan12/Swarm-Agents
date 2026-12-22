export function identityKey(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function requireText(value, field) {
  if (typeof value !== "string" || !value.trim()) throw new Error(`Missing ${field}`);
}

function requireNames(names, field, allowEmpty = false) {
  if (!Array.isArray(names) || (!allowEmpty && !names.length) || new Set(names).size !== names.length) {
    throw new Error(`Invalid ${field} list`);
  }
  for (const name of names) requireText(name, field);
}

function requirePass(record, label) {
  if (record?.status !== "PASS") throw new Error(`Missing passing result for ${label}`);
  requireText(record.evidence, `evidence for ${label}`);
}

export function validateScope(run, normalizePath) {
  const { components, integrationChecks, requiredApprovals } = run;
  if (!components || typeof components !== "object" || Array.isArray(components) || !Object.keys(components).length) {
    throw new Error("Declare affected components");
  }
  requireNames(integrationChecks, "integration checks", Object.keys(components).length === 1);
  requireNames(requiredApprovals, "required approvals", true);
  const roots = new Set();
  for (const [name, component] of Object.entries(components)) {
    requireText(name, "component name");
    requireText(component.owner, `owner for ${name}`);
    requireNames(component.checks, `checks for ${name}`);
    const root = normalizePath(component.root);
    for (const existing of roots) {
      if (root === existing || root.startsWith(existing + "/") || existing.startsWith(root + "/")) {
        throw new Error(`Overlapping component roots: ${existing}, ${root}`);
      }
    }
    roots.add(root);
  }
  for (const task of run.tasks) {
    for (const write of task.writes) {
      const path = normalizePath(write);
      if (![...roots].some(root => path === root || path.startsWith(root + "/"))) {
        throw new Error(`Outside declared component roots: ${write}`);
      }
    }
  }
}

export function validateSnapshot(run) {
  for (const [name, component] of Object.entries(run.components)) {
    requireText(component.revision, `integrated revision for ${name}`);
  }
}

export function validateEnterpriseResult(run, role, result) {
  if (!["tester", "verifier", "auditor"].includes(role)) return;
  validateSnapshot(run);
  for (const [name, component] of Object.entries(run.components)) {
    if (result.revisions?.[name] !== component.revision) throw new Error(`Stale revision for ${name}`);
    if (role === "tester") {
      for (const check of component.checks) {
        requirePass(result.checks?.[name]?.[check], `${name}/${check}`);
      }
    }
  }
  if (role === "tester" || role === "verifier") {
    for (const check of run.integrationChecks) {
      requirePass(result.integration?.[check], `${role}/${check}`);
    }
  }
}

export function validateApprovals(run) {
  for (const name of run.requiredApprovals) {
    const approval = run.approvals?.[name];
    if (approval?.candidate !== run.candidate || approval?.planVersion !== run.planVersion) {
      throw new Error(`Missing or stale approval: ${name}`);
    }
    for (const [component, details] of Object.entries(run.components)) {
      if (approval.revisions?.[component] !== details.revision) {
        throw new Error(`Stale approval for ${component}`);
      }
    }
    requirePass(approval, name);
    requireText(approval.reviewer, `reviewer for ${name}`);
    const reviewerKey = identityKey(approval.reviewer);
    if (Object.values(run.results).some(result => identityKey(result.agent) === reviewerKey)) {
      throw new Error(`External reviewer required for ${name}`);
    }
  }
}
