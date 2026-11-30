import { mkdtemp, writeFile, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { Repository } from "../src/repository.js";

const root = await mkdtemp(path.join(os.tmpdir(), "tiny-vcs-demo-"));
try {
  const repo = await Repository.init(root);
  await writeFile(path.join(root, "notes.txt"), "Version one\n");
  await repo.add(["notes.txt"]);
  const first = await repo.commit("Add notes");
  await writeFile(path.join(root, "notes.txt"), "Version two\n");
  await repo.add(["notes.txt"]);
  const second = await repo.commit("Update notes");
  console.log("Created commits:", first.hash.slice(0, 12), second.hash.slice(0, 12));
  console.log("History:", (await repo.log()).map(({ message }) => message));
  console.log("Snapshot contents:", await readFile(path.join(root, "notes.txt"), "utf8"));
} finally {
  await rm(root, { recursive: true, force: true });
}
