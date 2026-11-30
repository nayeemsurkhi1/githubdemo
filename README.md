# Build Your Own X — Nayeemuddin

An independent, hands-on engineering portfolio: small systems implemented from first principles, tested, documented, and explained.

**Author:** [@nayeemsurkhi1](https://github.com/nayeemsurkhi1)  
**Focus:** JavaScript · React · Node.js · Python · Databases · Distributed systems · AI

> This repository is an independent learning and engineering portfolio. It is not affiliated with CodeCrafters or the authors of the linked learning resources. Implementations here are written for this repository; external references are credited in the relevant project documentation.

## Why this repository exists

Recruiters and engineering teams should be able to inspect working code—not just a list of technologies. Each completed project aims to demonstrate implementation skill, engineering trade-offs, tests, and the ability to explain how software works internally.

## Projects

| Project | Area | Status | What it demonstrates |
|---|---|---|---|
| [JSON parser from scratch](projects/javascript/json-parser) | JavaScript / language tooling | **Completed** | Recursive-descent parsing, grammar, error reporting, automated tests |
| [Tiny VCS](projects/nodejs/tiny-vcs) | Node.js / systems | **Implemented** | SHA-256 object store, blob/tree/commit objects, staging index, commit history |
| [In-memory job queue](projects/nodejs/job-queue) | Node.js / backend | **Implemented** | FIFO execution, bounded concurrency, retries, lifecycle states, tests |
| Mini search engine | Python | Planned | Tokenization, inverted index, ranking |
| Retrieval-augmented assistant | AI / Python | Planned | Chunking, retrieval, evaluation, grounded answers |

Only projects marked **Completed** are represented as implemented. Planned entries are a roadmap, not claims of finished work.

## Repository structure

```text
.
├── projects/
│   └── javascript/
│   │   └── json-parser/\n│   └── nodejs/\n│       ├── job-queue/\n│       └── tiny-vcs/
│           ├── src/
│           ├── test/
│           ├── examples/
│           └── README.md
├── docs/
├── .github/workflows/
└── README.md
```

## Quick start

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/nayeemsurkhi1/githubdemo.git
cd githubdemo/projects/javascript/json-parser
npm test
npm run example
```

## Engineering standards

Every completed project should include:
- An original implementation with a clearly stated scope
- A concise architecture and algorithm explanation
- Reproducible setup and run instructions
- Automated tests, including edge cases and invalid input
- Example inputs and outputs
- Known limitations and possible extensions
- Attribution for external specifications and learning references

## Roadmap

1. Build and verify each project independently.
2. Add CI so tests run automatically on pushes and pull requests.
3. Publish short design notes explaining decisions and trade-offs.
4. Add benchmarks only where they provide meaningful evidence.

## License

Unless a project directory states otherwise, original source code in this repository is licensed under the MIT License. Third-party specifications, names, and linked resources remain subject to their respective terms.
