import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { Repository, TinyVcsError } from "../src/repository.js";

async function sandbox(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "tiny-vcs-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

test("initializes a repository and rejects duplicate initialization", async (t) => {
  const root = await sandbox(t);
  const repo = await Repository.init(root);
  assert.equal(await repo.headCommit(), null);
  await assert.rejects(() => Repository.init(root), /already initialized/);
});

test("stages files and creates a readable commit", async (t) => {
  const root = await sandbox(t);
  const repo = await Repository.init(root);
  await writeFile(path.join(root, "hello.txt"), "hello world");
  const staged = await repo.add(["hello.txt"]);
  assert.deepEqual(staged, ["hello.txt"]);
  const commit = await repo.commit("Add greeting");
  assert.match(commit.hash, /^[a-f0-9]{64}$/);
  assert.equal(commit.message, "Add greeting");
  assert.equal((await repo.log())[0].hash, commit.hash);
  assert.deepEqual((await repo.status()).staged, []);
});

test("new commits preserve unchanged files from the parent snapshot", async (t) => {
  const root = await sandbox(t);
  const repo = await Repository.init(root);
  await writeFile(path.join(root, "a.txt"), "A");
  await writeFile(path.join(root, "b.txt"), "B");
  await repo.add(["a.txt", "b.txt"]);
  const first = await repo.commit("Add two files");

  await writeFile(path.join(root, "a.txt"), "A2");
  await repo.add(["a.txt"]);
  const second = await repo.commit("Update A");

  const history = await repo.log();
  assert.equal(history.length, 2);
  assert.equal(history[0].parent, first.hash);
  const tree = JSON.parse((await repo.readObject(second.tree, "tree")).toString());
  assert.deepEqual(Object.keys(tree).sort(), ["a.txt", "b.txt"]);
});

test("reports working-tree modifications", async (t) => {
  const root = await sandbox(t);
  const repo = await Repository.init(root);
  await writeFile(path.join(root, "file.txt"), "one");
  await repo.add(["file.txt"]);
  await repo.commit("Initial");
  await writeFile(path.join(root, "file.txt"), "two");
  assert.deepEqual((await repo.status()).modified, ["file.txt"]);
});

test("rejects paths outside the repository and metadata staging", async (t) => {
  const root = await sandbox(t);
  const repo = await Repository.init(root);
  await assert.rejects(() => repo.add(["../outside.txt"]), TinyVcsError);
  await assert.rejects(() => repo.add([".tinygit/index.json"]), /metadata/);
});

test("rejects missing files, empty commits, and empty messages", async (t) => {
  const root = await sandbox(t);
  const repo = await Repository.init(root);
  await assert.rejects(() => repo.add(["missing.txt"]), /does not exist/);
  await assert.rejects(() => repo.commit("empty"), /Nothing staged/);
  await writeFile(path.join(root, "x.txt"), "x");
  await repo.add(["x.txt"]);
  await assert.rejects(() => repo.commit("  "), /cannot be empty/);
});

test("detects object corruption", async (t) => {
  const root = await sandbox(t);
  const repo = await Repository.init(root);
  await writeFile(path.join(root, "x.txt"), "x");
  await repo.add(["x.txt"]);
  const index = JSON.parse(await readFile(repo.indexFile, "utf8"));
  await writeFile(path.join(repo.objects, index["x.txt"]), "blob\0tampered");
  await assert.rejects(() => repo.readObject(index["x.txt"], "blob"), /integrity/);
});

test("rejects invalid log limits", async (t) => {
  const root = await sandbox(t);
  const repo = await Repository.init(root);
  await assert.rejects(() => repo.log({ limit: 0 }), /positive integer/);
});
