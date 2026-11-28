# Dependency Security Audit

## Latest automated result

- Date: 2026-11-28
- Workflow: GitHub Actions, `Dependency Audit`
- Run: https://github.com/yusi20006-max/ganjoor-mcp-server/actions/runs/45986243017
- Runtime: Node.js 22 (GitHub-hosted runner)
- Install result: `npm ci` completed successfully
- Audit command: `npm audit --audit-level=moderate`
- Result: **0 vulnerabilities** (audit job passed)
- Validation in the same run: typecheck, build, and offline MCP test suite all passed.

The dependency audit runs on pull requests and pushes to `main`, and is scheduled weekly. This is automated dependency evidence, not a complete manual application-security assessment.

## Scope and limitations

This report records the automated dependency audit only. It does not claim that the full application security baseline in Issue #6 is complete. Secrets handling, error disclosure, input validation, outbound API behavior, and container/deployment configuration still require explicit review and evidence before that issue can be closed.

## Previous findings

The earlier Zod 3 dependency graph reported moderate and high advisories, including a high-severity Zod advisory. The focused Zod 4 migration updated the npm lockfile, and the current audit now reports zero vulnerabilities. The MCP SDK minimum was also raised to `^1.23.0` so the declared dependency range supports Zod 4 schemas.
