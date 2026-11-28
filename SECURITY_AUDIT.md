# Comprehensive Security Audit (Issue #6)

**Audit date:** 2026-11-28  
**Repository commit reviewed:** `5c628dfec3723d84dd128439194d44c712a6201b` (main, prior to this audit PR)  
**Scope:** application code, HTTP transport/authentication, upstream API handling, schemas, Docker/Compose, package/dependency baseline, GitHub Actions, security reporting policy.  
**Method:** source and configuration review plus automated dependency audit evidence already recorded in CI. This is a repository review, not a penetration test or independent external certification.

## Executive summary

- Dependency audit: **0 vulnerabilities** in latest successful CI audit (`npm audit --audit-level=moderate`).
- HTTP MCP route: bearer-token auth enforced before JSON parsing; minimum 32-character token; timing-safe comparison; Origin allow-list is an additional browser/DNS-rebinding defense.
- stdio is default transport and does not create an HTTP listener.
- **Fixed in this audit PR:** health endpoint information disclosure/inaccurate degraded status; upstream 5xx/transport error detail disclosure; Docker root execution and container privilege defaults; third-party GitHub Action tag pinning; workflow token permissions; security-reporting instructions.
- Findings are triaged; no finding is presented as an exploit without evidence.

## Findings and disposition

### H1 — Health endpoint reflected upstream exception text (Low/Moderate) — FIXED
Unauthenticated `/health` previously returned raw upstream fetch exception text and HTTP 200/ok for upstream non-2xx.
**Fix:** minimal generic health payload; no upstream body/exception reflected; non-2xx upstream returns HTTP 503.

### H2 — Upstream error details surfaced to MCP callers (Low/Moderate) — FIXED
Transport errors included configured API URL and low-level exception; 5xx response detail could contain stack traces/internal details.
**Fix:** transport message no longer echoes URL/network exception; 5xx response detail is suppressed.

### H3 — Docker runtime ran as root with broad container defaults (Moderate) — FIXED
Image did not specify non-root user; Compose did not restrict writes, Linux capabilities, privilege escalation, or process count.
**Fix:** runtime uses image's `node` user; Compose sets read-only root filesystem, limited noexec/nosuid tmpfs for `/tmp`, drops capabilities, enables no-new-privileges, caps process count. Runtime validation still needed on Docker host.

### H4 — Mutable third-party Actions and unspecified permissions (Moderate supply-chain hardening) — FIXED
Actions were referenced by mutable tags and read-only workflows lacked explicit token permissions.
**Fix:** checkout/setup-node and MCP publisher Action pinned to tag-resolved commit SHAs; CI declares `contents: read`; publisher retains `contents: read` and `id-token: write`. SHA pins require deliberate update maintenance.

### H5 — Security reporting referred to missing contact (Process) — FIXED
Policy referenced an email/contact that was not actually listed.
**Fix:** GitHub private vulnerability reporting if enabled; otherwise contact repository owner privately via profile, with no exploit details in public issues.

## Reviewed controls

- **Secrets:** no obvious hard-coded credentials or secret files found in reviewed inventory/source/config. GitHub secret-scanning settings and historical commit scanning could not be independently verified; this is not proof that history contains no secrets.
- **Input validation:** strict Zod objects and shared numeric ID/page constraints. Some offset/count tools intentionally support `0` for all results; large requests can increase upstream load. No user-tool argument directly selects arbitrary URL.
- **Outbound API:** fixed endpoint paths plus query/body parameters. `GANJOOR_API_BASE_URL` is a deployment/test override; set only to trusted upstream. It can point to internal hosts if misconfigured and is not exposed as a user argument.
- **HTTP auth:** bearer auth required; middleware runs before JSON parsing; Origin is not authentication. Remote HTTP should be behind private network/TLS proxy with limits.
- **Rate limiting:** no app-level limiter. Proxy rate/connection limits are recommended for any remote exposure.
- **Health:** unauthenticated for container checks, but now returns generic data. Restrict through proxy if deployed publicly/shared.
- **Container:** hardening changes added, but Docker build/runtime tests need a Docker-capable host. Base image uses Node Alpine tags, not immutable digests.
- **External links/content:** upstream data may contain external URLs; clients should treat returned links as untrusted.
- **npm:** lockfile, CI audit, and weekly audit workflow exist; audit currently reports zero vulnerabilities.

## Residual hardening recommendations

1. Add/enforce rate and connection limits at the reverse proxy for remote HTTP.
2. Pin Docker base images by digest and automate image updates.
3. Verify/enable GitHub secret scanning and private vulnerability reporting settings.
4. Add response-size limits for upstream fetches.
5. Consider maximums for count-style tools; documented “all results” behavior retained for compatibility.
6. Validate hardened Compose on a Docker-capable host: non-root, read-only filesystem, health check, graceful shutdown.
7. Maintain SHA-pinned Actions to receive reviewed updates.

## Conclusion

Actionable baseline findings from this review are addressed in this branch. Base-branch dependency audit and CI evidence were green; this PR must pass CI before merge. Docker runtime validation should be recorded as unavailable or completed based on host testing. Residual recommendations remain follow-up hardening, not unverified claims of vulnerabilities.
