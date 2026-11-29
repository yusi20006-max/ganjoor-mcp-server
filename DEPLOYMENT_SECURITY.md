# Deployment security guide (Issue #46)

## HTTP exposure

- Keep Compose's host binding at `127.0.0.1:3000`; do not publish the MCP port directly to the public Internet.
- Supply a random bearer token of at least 32 characters via `MCP_AUTH_TOKEN`. Do not commit the token or put it in image build args.
- If remote access is required, terminate TLS at a trusted reverse proxy and restrict the backend to a private network.
- Require proxy request-rate and connection limits, request/body limits, idle/read timeouts, and IP allow-listing where practical. The MCP service has no built-in rate limiter.
- Forward only explicit trusted `Origin` values through `ALLOWED_ORIGINS`; Origin is defense-in-depth, not authentication.

## Container hardening

Compose enables read-only root FS, a noexec/nosuid tmpfs, drops all capabilities, enables no-new-privileges, and limits PIDs. Runtime validation still requires a Docker-capable host. Verify the container UID is non-root and that health checks and graceful shutdown work in the target environment.

## Upstream response-size guard

The client reads Ganjoor response streams incrementally and defaults to a 5 MiB maximum. Trusted operators may adjust `GANJOOR_MAX_RESPONSE_BYTES`, but should keep it bounded. Oversized responses fail with a generic upstream-size error.

## Image maintenance

Dependabot tracks Docker base-image updates weekly. Rebuild and test promptly after updates. Immutable digest pinning is recommended for production releases; this repository currently retains Node Alpine tags until a trusted build environment can resolve, validate, and automate digest updates.

## Repository security settings

Repository administrators should verify secret scanning, push protection (if available), and private vulnerability reporting in GitHub Settings > Security. Settings are not changed by source-code PRs and historical scanning status cannot be inferred from repository files.
