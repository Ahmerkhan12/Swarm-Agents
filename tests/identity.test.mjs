import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const checker = fileURLToPath(new URL("../scripts/check-plan.mjs", import.meta.url));

function passingRun() {
  const run = JSON.parse(readFileSync(new URL("../assets/enterprise.json", import.meta.url)));
  const pass = { status: "PASS", evidence: "fixture" };
  const checks = names => Object.fromEntries(names.map(name => [name, pass]));
  run.candidate = "snapshot-1";
  const revisions = {};
  const suites = {};
  for (const [name, component] of Object.entries(run.components)) {
    component.revision = name + "-1";
    revisions[name] = component.revision;
    suites[name] = checks(component.checks);
  }
  const snapshot = { ...pass, planVersion: run.planVersion, candidate: run.candidate, revisions };
  for (const { id } of run.tasks) {
    run.results[id] = { ...snapshot, agent: "Agent-" + id };
  }
  run.results.test.checks = suites;
  run.results.test.integration = checks(run.integrationChecks);
  run.results.verify.integration = checks(run.integrationChecks);
  run.results.audit.coverage = checks(Object.keys(run.requirements));
  run.approvals["change-review"] = { ...snapshot, reviewer: "External-Owner" };
  return run;
}

function check(t, run, expectedError) {
  const folder = mkdtempSync(join(tmpdir(), "swarm-identity-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const file = join(folder, "run.json");
  const input = JSON.stringify(run);
  writeFileSync(file, input);
  const result = spawnSync(process.execPath, [checker, file, "--require-enterprise"], { encoding: "utf8" });
  assert.ifError(result.error);
  assert.equal(result.status, expectedError ? 1 : 0, result.stderr || result.stdout);
  if (expectedError) assert.match(result.stderr, expectedError);
  else assert.match(result.stdout, /All six stages passed/);
  assert.equal(readFileSync(file, "utf8"), input);
}

test("distinct mixed-case identities retain their original spelling", t => {
  check(t, passingRun());
});

for (const value of ["Agent-plan", "AGENT-PLAN", "  aGeNt-PlAn\t"]) {
  test(`reject reused agent ${JSON.stringify(value)}`, t => {
    const run = passingRun();
    run.results.review.agent = value;
    check(t, run, /review requires a distinct agent/);
  });
  test(`reject external reviewer matching ${JSON.stringify(value)}`, t => {
    const run = passingRun();
    run.approvals["change-review"].reviewer = value;
    check(t, run, /External reviewer required/);
  });
}

test("reject a missing agent", t => {
  const run = passingRun();
  delete run.results.review.agent;
  check(t, run, /review requires a distinct agent/);
});

test("reject a blank reviewer", t => {
  const run = passingRun();
  run.approvals["change-review"].reviewer = "  ";
  check(t, run, /Missing reviewer/);
});
