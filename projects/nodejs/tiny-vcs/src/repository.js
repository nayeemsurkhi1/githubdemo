import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

const META = ".tinygit";

export class TinyVcsError extends Error {
  constructor(message) {
    super(message);
    this.name = "TinyVcsError";
  }
}

export class Repository {
  constructor(root) {
    this.root = path.resolve(root);
    this.meta = path.join(this.root, META);
    this.objects = path.join(this.meta, "objects");
    this.indexFile = path.join(this.meta, "index.json");
    this.headFile = path.join(this.meta, "HEAD");
  }

  static async init(root = process.cwd()) {
    const repo = new Repository(root);
    await fs.mkdir(repo.root, { recursive: true });
    try {
      await fs.access(repo.meta);
      throw new TinyVcsError("Repository already initialized");
    } catch (error) {
      if (error instanceof TinyVcsError) throw error;
      if (error.code !== "ENOENT") throw error;
    }

    await fs.mkdir(repo.objects, { recursive: true });
    await fs.mkdir(path.join(repo.meta, "refs", "heads"), { recursive: true });
    await fs.writeFile(repo.indexFile, JSON.stringify({}, null, 2) + "\n");
    await fs.writeFile(repo.headFile, "ref: refs/heads/main\n");
    return repo;
  }

  static async open(root = process.cwd()) {
    const repo = new Repository(root);
    try {
      await fs.access(repo.headFile);
      await fs.access(repo.objects);
      return repo;
    } catch {
      throw new TinyVcsError("Not a Tiny VCS repository (run tiny-vcs init first)");
    }
  }

  hash(type, content) {
    return createHash("sha256")
      .update(type + "\0")
      .update(content)
      .digest("hex");
  }

  async writeObject(type, content) {
    const data = Buffer.isBuffer(content) ? content : Buffer.from(content);
    const hash = this.hash(type, data);
    const file = path.join(this.objects, hash);
    try {
      await fs.access(file);
    } catch {
      const temporary = file + "." + process.pid + ".tmp";
      await fs.writeFile(temporary, type + "\0");
      await fs.appendFile(temporary, data);
      await fs.rename(temporary, file);
    }
    return hash;
  }

  async readObject(hash, expectedType) {
    if (!/^[a-f0-9]{64}$/.test(hash)) throw new TinyVcsError("Invalid object id");
    const file = path.join(this.objects, hash);
    let stored;
    try {
      stored = await fs.readFile(file);
    } catch {
      throw new TinyVcsError(`Object not found: ${hash}`);
    }
    const separator = stored.indexOf(0);
    const type = stored.subarray(0, separator).toString();
    const content = stored.subarray(separator + 1);
    if (type !== expectedType) throw new TinyVcsError(`Expected ${expectedType} object, found ${type}`);
    if (this.hash(type, content) !== hash) throw new TinyVcsError("Object integrity check failed");
    return content;
  }

  safeRelative(filePath) {
    if (typeof filePath !== "string" || filePath.trim() === "") {
      throw new TinyVcsError("A file path is required");
    }
    const absolute = path.resolve(this.root, filePath);
    const relative = path.relative(this.root, absolute);
    if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
      throw new TinyVcsError("Path must refer to a file inside the repository");
    }
    if (relative === META || relative.startsWith(META + path.sep)) {
      throw new TinyVcsError("Repository metadata cannot be staged");
    }
    return relative.split(path.sep).join("/");
  }

  async readIndex() {
    try {
      return JSON.parse(await fs.readFile(this.indexFile, "utf8"));
    } catch {
      throw new TinyVcsError("Index is corrupt or unreadable");
    }
  }

  async writeIndex(index) {
    await fs.writeFile(this.indexFile, JSON.stringify(index, null, 2) + "\n");
  }

  async headRef() {
    const value = (await fs.readFile(this.headFile, "utf8")).trim();
    if (!value.startsWith("ref: refs/heads/")) throw new TinyVcsError("Detached HEAD is not supported");
    return path.join(this.meta, value.slice(5));
  }

  async headCommit() {
    const ref = await this.headRef();
    try {
      return (await fs.readFile(ref, "utf8")).trim() || null;
    } catch (error) {
      if (error.code === "ENOENT") return null;
      throw error;
    }
  }

  async commitObject(hash) {
    if (!hash) return null;
    return JSON.parse((await this.readObject(hash, "commit")).toString("utf8"));
  }

  async add(filePaths) {
    if (!Array.isArray(filePaths) || filePaths.length === 0) {
      throw new TinyVcsError("Provide at least one file path");
    }
    const index = await this.readIndex();
    for (const input of filePaths) {
      const relative = this.safeRelative(input);
      const absolute = path.join(this.root, relative);
      let stat;
      try {
        stat = await fs.lstat(absolute);
      } catch {
        throw new TinyVcsError(`File does not exist: ${input}`);
      }
      if (!stat.isFile() || stat.isSymbolicLink()) {
        throw new TinyVcsError(`Only regular files can be staged: ${input}`);
      }
      const content = await fs.readFile(absolute);
      index[relative] = await this.writeObject("blob", content);
    }
    await this.writeIndex(index);
    return Object.keys(index).sort();
  }

  async commit(message) {
    if (typeof message !== "string" || message.trim() === "") {
      throw new TinyVcsError("Commit message cannot be empty");
    }
    const index = await this.readIndex();
    if (Object.keys(index).length === 0) throw new TinyVcsError("Nothing staged to commit");

    const parent = await this.headCommit();
    const previous = await this.commitObject(parent);
    const tree = { ...(previous?.tree ?? {}), ...index };
    const treeHash = await this.writeObject("tree", JSON.stringify(tree));
    const commit = {
      tree: treeHash,
      parent,
      message: message.trim(),
      timestamp: new Date().toISOString()
    };
    const commitHash = await this.writeObject("commit", JSON.stringify(commit));
    const ref = await this.headRef();
    await fs.mkdir(path.dirname(ref), { recursive: true });
    await fs.writeFile(ref, commitHash + "\n");
    await this.writeIndex({});
    return { hash: commitHash, ...commit };
  }

  async log({ limit = 20 } = {}) {
    if (!Number.isInteger(limit) || limit < 1) throw new TinyVcsError("Log limit must be a positive integer");
    const entries = [];
    let hash = await this.headCommit();
    while (hash && entries.length < limit) {
      const commit = await this.commitObject(hash);
      entries.push({ hash, ...commit });
      hash = commit.parent;
    }
    return entries;
  }

  async status() {
    const staged = await this.readIndex();
    const head = await this.headCommit();
    const commit = await this.commitObject(head);
    const committedTree = commit
      ? JSON.parse((await this.readObject(commit.tree, "tree")).toString("utf8"))
      : {};
    const stagedFiles = Object.keys(staged).sort();
    const modified = [];
    for (const [file, blobHash] of Object.entries(committedTree)) {
      const absolute = path.join(this.root, file);
      try {
        const stat = await fs.lstat(absolute);
        if (!stat.isFile() || stat.isSymbolicLink()) {
          modified.push(file);
          continue;
        }
        const current = await fs.readFile(absolute);
        if (this.hash("blob", current) !== blobHash && !Object.hasOwn(staged, file)) {
          modified.push(file);
        }
      } catch {
        modified.push(file);
      }
    }
    return { staged: stagedFiles, modified: modified.sort(), head };
  }
}
