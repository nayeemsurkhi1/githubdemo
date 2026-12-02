# Nayeemuddin | Technology Lead · Full-Stack Engineering

[![CI](https://github.com/nayeemsurkhi1/githubdemo/actions/workflows/ci.yml/badge.svg)](https://github.com/nayeemsurkhi1/githubdemo/actions/workflows/ci.yml)
[![GitHub](https://img.shields.io/badge/GitHub-nayeemsurkhi1-181717?logo=github)](https://github.com/nayeemsurkhi1)

**11+ years in software engineering · Technology Lead · Senior Full-Stack Developer**

I build maintainable web platforms, lead technical execution, and turn complex requirements into reliable software. My core strengths are **JavaScript, React.js, Node.js, API design, and full-stack architecture**, with experience across Python/Django, databases, CMS platforms, cloud tooling, and AI-assisted development.

This repository is my hands-on engineering portfolio: implementations built from first principles, with tests, design notes, trade-offs, and clear limitations. It is designed to show how I think and build—not simply list technologies.

**Explore:** [GitHub profile](https://github.com/nayeemsurkhi1) · [All projects below](#engineering-projects) · [How I approach technical leadership](docs/technology-leadership.md)

---

## Recruiter quick scan

| What you may be hiring for | Evidence in this portfolio |
|---|---|
| Technical leadership | Architecture decisions, engineering standards, delivery and quality principles in [Technology Leadership](docs/technology-leadership.md) |
| Strong JavaScript fundamentals | [JSON parser from scratch](projects/javascript/json-parser) |
| Backend and asynchronous processing | [Node.js job queue](projects/nodejs/job-queue) |
| Systems thinking and data structures | [Tiny VCS](projects/nodejs/tiny-vcs) |
| Engineering quality | Automated tests, CI workflow, error handling, documented limitations |
| Ownership and communication | Reproducible examples, architecture explanations, decision records and project documentation |

## Selected client and product experience

My portfolio combines enterprise delivery, independent client ownership, and hands-on product engineering. The examples below are intentionally separated so that client engagements are not confused with personal projects.

### Enterprise client engagements

- **Abbott** — React.js and AEM UI component delivery, dynamic forms, API integration, responsive implementation and team coordination.
- **Mars** — Drupal multi-site experience, shared UI components, Acquia Cloud and delivery coordination.
- **Amgen** — React-based UI enhancements, Node.js/API integration coordination and responsive enterprise web delivery.
- **Clinique Education** — short-term UI stabilisation work covering login issues, mobile responsiveness and page-loading problems.

These engagements were delivered as part of Cognizant client work; they are experience summaries, not public source-code samples.

### Independent client work

- **[CuraNest Wellness](https://curanestwellness.com/)** — independent personal-client website engagement. The [repository](https://github.com/nayeemsurkhi1/client-curanestwellness) documents the static front-end implementation, its consultation-to-WhatsApp flow and its current limitations. It does not claim a custom backend or persistent form processing.
- **Qualityze** — custom WordPress website development, product enquiry workflows and PDF-related functionality.
- **Ginni Basket** — e-commerce website work.
- **Moneymindz / Jobmindz** — CRM, job portal and HRMS business application work.

### Personal product engineering

- **[CampusFlow College ERP case study](docs/campusflow-college-erp-case-study.md)** — personal MERN-based College ERP project covering four role experiences, authentication, role-scoped APIs and academic workflows. The [source repository](https://github.com/nayeemsurkhi1/collegeerp) remains private; the public case study documents its scope and limitations without exposing credentials or data.
- **[Build Your Own X engineering portfolio](https://github.com/nayeemsurkhi1/githubdemo)** — independent systems implementations with tests and design notes.

## Engineering projects

These projects are independently implemented for this portfolio. Status is explicit: **Implemented** means source and tests are committed; CI results are shown by GitHub Actions when available.

| Project | Stack | Engineering signal | Status |
|---|---|---|---|
| [JSON parser from scratch](projects/javascript/json-parser) | JavaScript, Node.js | Recursive-descent parsing, grammar validation, escape handling, useful syntax errors | **Implemented** |
| [In-memory job queue](projects/nodejs/job-queue) | Node.js, JavaScript | Bounded concurrency, retries, exponential backoff, lifecycle states, failure isolation | **Implemented** |
| [Tiny VCS](projects/nodejs/tiny-vcs) | Node.js, SHA-256 | Content-addressed objects, blobs, trees, commits, staging index, integrity checks | **Implemented** |
| Mini search engine | Python | Tokenization, inverted index, ranking | Planned |
| Retrieval-augmented assistant | Python, AI | Document ingestion, retrieval, evaluation, grounded responses | Planned |

### What makes these projects worth reviewing?

- **Not tutorial copies:** each implementation is authored for this repository and has a clearly stated scope.
- **Tests are part of the design:** edge cases and failure paths are considered, not added as an afterthought.
- **Trade-offs are visible:** each project documents what it does not support and why.
- **Runnable:** setup, test, and example commands are included.
- **Honest status:** planned work is not presented as completed production experience.

## Technical strengths

**Frontend:** React.js, Hooks, Context API, Redux, React Router, JavaScript (ES6+), HTML, CSS/SCSS, responsive UI, Vite, Webpack.

**Backend:** Node.js, Express.js, REST API design, Python/Django, PHP/Laravel.

**Data:** MongoDB, MySQL, data modelling, query design.

**Platforms and delivery:** AEM, Sitecore, WordPress, Drupal, Git, GitHub, CI/CD, AWS, Azure DevOps, testing and debugging tools.

**Engineering practices:** component architecture, code reviews, mentoring, technical planning, debugging, performance, maintainability, secure-by-default design, stakeholder communication.

## How I approach technical leadership

A Technology Lead should create clarity and improve the team's ability to deliver—not become a bottleneck or simply distribute tasks.

My working principles:
1. **Clarify the problem first:** align business outcomes, users, constraints, and measurable acceptance criteria.
2. **Design for change:** define boundaries, contracts, data ownership, failure behavior, and extension points before implementation.
3. **Keep quality observable:** automate tests and checks; make failures diagnosable.
4. **Enable the team:** explain decisions, review constructively, mentor through real work, and share ownership.
5. **Deliver incrementally:** reduce risk with small, reviewable changes and visible milestones.
6. **Own production outcomes:** consider security, performance, accessibility, monitoring, rollback, and supportability.

Read the detailed [Technology Leadership & Engineering Approach](docs/technology-leadership.md), [Architecture Decision Record template](docs/architecture-decision-record-template.md), and [Production Readiness Checklist](docs/production-readiness-checklist.md).

## Run a project locally

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/nayeemsurkhi1/githubdemo.git
cd githubdemo/projects/javascript/json-parser
npm test
npm run example
```

For the other Node.js projects, run the same commands from their respective directories:

- `projects/nodejs/job-queue`
- `projects/nodejs/tiny-vcs`

## Repository structure

```text
.
├── projects/
│   ├── javascript/json-parser/
│   └── nodejs/
│       ├── job-queue/
│       └── tiny-vcs/
├── docs/
│   ├── technology-leadership.md
│   ├── architecture-decision-record-template.md
│   └── production-readiness-checklist.md
└── .github/workflows/ci.yml
```

## Let's talk

I’m interested in **Technology Lead, Technical Lead, Engineering Lead, Senior UI/Frontend Developer, React.js Developer, Full-Stack Developer, Senior Software Engineer, Software Developer, and hands-on engineering leadership opportunities**. I’m open to roles across frontend, full-stack and software engineering where I can contribute directly to implementation while bringing technical ownership, mentoring and delivery leadership.

[Review my GitHub repositories](https://github.com/nayeemsurkhi1) and the working examples above. I’m happy to walk through the architecture, trade-offs, tests, and next steps for any implementation.

---

## Independence and licensing

This is an independent portfolio and is not affiliated with CodeCrafters or the authors of any external learning resources. Project implementations are written for this repository; relevant specifications and references are credited in each project. Original source code is licensed under the MIT License unless a project states otherwise.
