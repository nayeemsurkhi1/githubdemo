# Production Readiness Checklist

Use this checklist during design review and before release. Mark items not applicable with a reason.

## Product and behavior
- [ ] Acceptance criteria are met.
- [ ] Loading, empty, error, permission, and recovery states are handled.
- [ ] User-facing changes are documented.

## Architecture and data
- [ ] API and event contracts are reviewed.
- [ ] Data migration and backward compatibility are considered.
- [ ] Timeouts, retries, idempotency, and concurrency are defined where relevant.
- [ ] Backup, restore, and data-retention expectations are known.

## Security and privacy
- [ ] Authentication and authorization are enforced server-side.
- [ ] Inputs are validated and outputs safely encoded.
- [ ] Secrets are not committed or logged.
- [ ] Sensitive data collection, access, and retention are minimized.
- [ ] Dependencies and known vulnerabilities are reviewed.

## Quality and performance
- [ ] Appropriate unit and integration tests pass.
- [ ] Critical user journeys have end-to-end coverage where practical.
- [ ] Accessibility and responsive behavior are reviewed for UI changes.
- [ ] Performance has been considered against realistic usage.

## Operations
- [ ] Logs and useful metrics exist.
- [ ] Alerts and dashboards are updated where needed.
- [ ] Deployment and rollback steps are documented.
- [ ] Feature flags or staged rollout are considered for risky changes.
- [ ] Support ownership and incident escalation are clear.

## Release decision
- **Owner:**
- **Release date:**
- **Known risks accepted:**
- **Rollback trigger:**
