#!/usr/bin/env node
import { Repository, TinyVcsError } from "./repository.js";

const [command, ...args] = process.argv.slice(2);

try {
  if (command === "init") {
    await Repository.init(process.cwd());
    console.log("Initialized empty Tiny VCS repository.");
  } else {
    const repo = await Repository.open(process.cwd());
    if (command === "add") {
      const files = await repo.add(args);
      console.log(`Staged ${files.length} file(s).`);
    } else if (command === "commit") {
      const messageIndex = args.indexOf("-m");
      const message = messageIndex >= 0 ? args.slice(messageIndex + 1).join(" ") : "";
      const commit = await repo.commit(message);
      console.log(`[${commit.hash.slice(0, 12)}] ${commit.message}`);
    } else if (command === "log") {
      const entries = await repo.log();
      if (entries.length === 0) console.log("No commits yet.");
      for (const entry of entries) {
        console.log(`commit ${entry.hash}\nDate:   ${entry.timestamp}\n\n    ${entry.message}\n`);
      }
    } else if (command === "status") {
      const status = await repo.status();
      console.log("Staged files:", status.staged.length ? status.staged.join(", ") : "(none)");
      console.log("Modified files:", status.modified.length ? status.modified.join(", ") : "(none)");
      console.log("HEAD:", status.head ?? "(unborn)");
    } else {
      console.log("Usage: tiny-vcs <init|add <file...>|commit -m <message>|status|log>");
      process.exitCode = 1;
    }
  }
} catch (error) {
  if (error instanceof TinyVcsError || error instanceof Error) {
    console.error(`tiny-vcs: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
