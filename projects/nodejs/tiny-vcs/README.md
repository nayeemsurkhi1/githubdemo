# Tiny VCS — Build a Version Control System

A small local version-control system implemented with Node.js. It uses SHA-256 content-addressed objects, immutable commit snapshots, a staging index, and a branch reference.

## Run

Requires Node.js 20+.

```bash
npm test
npm run example
```

## Try the CLI

From this project directory, the CLI can be run with Node:

```bash
node src/cli.js init
echo "first version" > notes.txt
node src/cli.js add notes.txt
node src/cli.js commit -m "Add notes"
node src/cli.js status
node src/cli.js log
```

## Internal storage

```text
.tinygit/
├── HEAD
├── index.json
├── objects/
└── refs/
    └── heads/
        └── main
```

- **Blob:** raw file contents stored under a SHA-256 object ID.
- **Tree:** a JSON snapshot mapping repository-relative paths to blob IDs.
- **Commit:** a JSON object containing the tree ID, parent commit ID, message, and timestamp.
- **Index:** the staging area mapping paths to blob IDs.
- **HEAD:** points to the current branch reference.

Objects are written once and are immutable. A commit creates a new tree and commit object, then advances the branch reference. Previous commits remain reachable through parent links.

## Commands

| Command | Purpose |
|---|---|
| `init` | Initialize a repository |
| `add <file...>` | Stage regular files |
| `commit -m <message>` | Create a snapshot commit |
| `status` | Show staged and modified tracked files |
| `log` | Display commit history |

## Design decisions and limitations

- SHA-256 hashes include the object type and a NUL separator, preventing identical bytes of different object types from sharing an ID.
- Object reads verify both type and hash before returning content.
- Paths are normalized and prevented from escaping the repository or staging internal metadata.
- Commits preserve unchanged files from the parent snapshot.
- This is a deliberately small educational implementation: no checkout/reset/merge, deletion staging, branch creation, remote protocol, packfiles, ignore rules, file mode tracking, or crash-safe transactional ref updates.
- The status command reports modified tracked files; it does not currently discover untracked files or distinguish staged changes from subsequent unstaged edits to the same path.
- It is not compatible with Git's on-disk format or command semantics.

The goal is to make the core ideas inspectable, not to claim feature parity with Git.
