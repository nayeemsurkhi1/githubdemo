# CampusFlow — College ERP

> A personal full-stack product project demonstrating role-based workflows for a college management platform. This is a development/demo application, not a production-certified institutional system.

**Repository:** [nayeemsurkhi1/collegeerp](https://github.com/nayeemsurkhi1/collegeerp) (private source repository)  
**Stack:** React 18, Vite, React Router, Node.js, Express, MongoDB, Mongoose  
**Architecture:** React client + Express API + MongoDB persistence

## Project objective

Build a modular College ERP starter that brings common academic and administrative workflows into one application, with distinct experiences for administrators, teachers, students and parents.

## Application structure

- **Frontend:** React 18, Vite, React Router and a responsive role-specific application shell.
- **Backend:** Node.js and Express REST API.
- **Persistence:** MongoDB with Mongoose models.
- **Authentication:** bcrypt password hashing, JWT in an HTTP-only cookie, session checks and role-aware authorization.
- **Demo data:** deterministic synthetic records for development; no real student or parent data is intended.

## Implemented scope

The project README documents the following implemented areas:

- Four role experiences: Admin, Teacher, Student and Parent.
- Login, logout, current-session check and password-change API.
- Authentication middleware and role authorization for protected routes.
- Role-aware dashboard APIs and dashboards.
- Student search, filtering, pagination, create, update and deactivation.
- Course, department, class, subject, teacher and parent directory views.
- Attendance APIs, with teacher write access restricted to assigned classes.
- Assignment creation, student submission and teacher evaluation APIs with class scoping.
- Examination creation, grade-entry and result-publication APIs.
- Role-scoped results, invoices, demo payment-ledger recording, notices and notifications.
- Admissions, grievances, staff leave, library, hostel and transport views/APIs.
- Administrative audit-log API and repeatable synthetic demo-data generation.

## Engineering considerations

- **Authorization at the API boundary:** protected routes use authentication and role checks; teacher attendance writes are scoped to assigned classes.
- **Session handling:** JWT is stored in an HTTP-only cookie rather than exposed as a browser-readable token.
- **Demo-data isolation:** the seeder is designed for a dedicated development database and refuses to run when `NODE_ENV=production`.
- **Operational clarity:** environment variables are documented and secrets are not intended to be committed.
- **Honest scope:** the project README explicitly lists incomplete workflows and checks that have not been run.

## Current limitations

This is a work in progress. The source README identifies several incomplete areas:

- Full admin create/edit workflows for teacher and parent accounts.
- Complete CRUD screens for several master-data areas.
- A full marks-entry grid and report-card PDF generator.
- Production payment-gateway integration (the current ledger is demo-only).
- Complete library, hostel and transport operator workflows.
- Document uploads, certificates, payroll, grievance approval UI and parent-teacher messaging.
- Automated browser/end-to-end tests.
- No LLM provider is connected by default.

The frontend production build and MongoDB integration/seed run were not reported as completed in the source README. Do not treat this project as production-ready.

## Run and validate

See the private source repository's README for the current Windows setup, environment configuration and commands. Typical validation commands documented there include:

```powershell
npm run check:api
npm run build
npm run seed:demo
```

Run these in a dedicated local demo environment. Never use real student data or production credentials with the demo seeder.

## Why this project is relevant to a Technology Lead role

CampusFlow demonstrates end-to-end product thinking across frontend architecture, REST API design, data modelling, authentication, role-based access control, workflow boundaries, synthetic test data and explicit production-readiness limitations. It is a personal engineering project, not a commercial client deployment.

---

*This public case study intentionally describes the project without exposing private source code, demo credentials, environment values or user data. The implementation details and status should be revalidated as development continues.*
