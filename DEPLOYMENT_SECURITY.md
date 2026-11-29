# Deployment security guide (Issue #46)

## Local/private HTTP deployment

1. Copy `.env.example` to `.env`.
2. Generate a strong token: `openssl rand -hex 32`.
3. Replace the placeholder in `.env` with that token. Keep `.env` private and never commit it.
4. Validate configuration: `docker compose config --quiet`.
5. Start: `docker compose up -d --build`.
6. Check health: `curl -fsS http://127.0.0.1:3000/health`.
7. The MCP endpoint is `http://127.0.0.1:3000/mcp`; send `Authorization: Bearer <token>`.
8. Stop: `docker compose down`.

Compose binds only to loopback. Do not change it to a public interface without TLS and a reverse proxy.

## HTTP exposure

- Keep Compose's host binding at `127.0.0.1:3000`; do not publish the MCP port directly to the public Internet.
- Supply a random bearer token of at least 32 characters via `MCP_AUTH_TOKEN`. Do not commit the token or put it in image build args.
- If remote access is required, terminate TLS at a trusted reverse proxy and restrict the backend to a private network.
- Require proxy request-rate and connection limits, request/body limits, idle/read timeouts, and IP allow-listing where practical. The MCP service has no built-in rate limiter.
- Forward only explicit trusted `Origin` values through `ALLOWED_ORIGINS`; Origin is defense-in-depth, not authentication.

## Container hardening

Compose enables read-only root FS, a noexec/nosuid tmpfs, drops all capabilities, enables no-new-privileges, and limits PIDs. Docker Runtime Validation CI builds and runs the image and verifies the security configuration, health, authentication, Origin checks, MCP initialize and shutdown. Still validate the deployment host's Docker version and operational environment.

## Upstream response-size guard

The client reads Ganjoor response streams incrementally and defaults to a 5 MiB maximum. Trusted operators may adjust `GANJOOR_MAX_RESPONSE_BYTES`, but should keep it bounded. Oversized responses fail with a generic upstream-size error.

## Image maintenance

Dependabot tracks Docker base-image updates weekly. Rebuild and test promptly after updates. Immutable digest pinning is recommended for production releases; digest pinning remains a follow-up until a trusted digest-resolution/update workflow is validated.

## Repository security settings

Repository administrators should verify secret scanning, push protection (if available), and private vulnerability reporting in GitHub Settings > Security. Settings are not changed by source-code PRs and historical scanning status cannot be inferred from repository files.
