import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import test from "node:test";

const hostDir = path.join(__dirname, "..");

function run(...args: string[]) {
  return spawnSync(
    process.execPath,
    ["--import", "tsx", "bin/gondolin.ts", "bash", ...args],
    {
      cwd: hostDir,
      env: process.env,
      encoding: "utf8",
      timeout: 15000,
    },
  );
}

test("cli: gondolin bash --memory without value errors", () => {
  const result = run("--memory");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr ?? "", /--memory requires an argument/);
});

test("cli: gondolin bash --cpus without value errors", () => {
  const result = run("--cpus");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr ?? "", /--cpus requires an argument/);
});

test("cli: gondolin bash --cpus 0 errors (must be positive integer)", () => {
  const result = run("--cpus", "0");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr ?? "", /--cpus must be a positive integer/);
});

test("cli: gondolin bash --cpus abc errors (must be positive integer)", () => {
  const result = run("--cpus", "abc");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr ?? "", /--cpus must be a positive integer/);
});

test("cli: gondolin bash --help includes --memory, --cpus, and VM Options", () => {
  const result = run("--help");
  const output = (result.stdout ?? "") + (result.stderr ?? "");
  assert.match(output, /--memory/);
  assert.match(output, /--cpus/);
  assert.match(output, /VM Options/);
});
