# Changelog

All notable changes to **Ganjoor MCP Server** are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org).

Maintenance rule: every user-facing change lands an entry under `[Unreleased]` in the matching
category (**Added · Changed · Deprecated · Removed · Fixed · Security**), grouped one heading
per category. Cutting a release renames `[Unreleased]` to `[x.y.z] - YYYY-MM-DD`, bumps the
version manifest in the same commit, and opens a fresh `[Unreleased]`. A pulled release keeps
its section, tagged `[YANKED]` after the date. Pre-first-release there
are no dated version sections: per Keep a Changelog, version headings correspond to real tagged
releases, so unreleased work stays under `[Unreleased]` until the first tag is cut.

## [Unreleased]

### Added

- Release validation workflow for metadata, npm packaging dry-run, tests, and dependency audit.
- Docker runtime validation covering security configuration, HTTP health/auth/Origin, MCP initialization, and graceful shutdown.
- Deployment guide and private `.env.example` for hardened Compose startup.
- 5 MiB default upstream response-body limit with safe configuration fallback.
- Weekly Dependabot checks for npm dependencies and Docker base images.

### Changed

- npm package identifier moved to `@yusi20006-max/ganjoor-mcp-server` to avoid the already-published unscoped name.
- README install instructions updated for the scoped package and secure Docker startup.

### Security

- Positive quoted-poem result counts capped at 1000 while preserving the documented all-results behavior.
- Docker runtime verified as non-root with read-only root filesystem, dropped capabilities, no-new-privileges, tmpfs, PID limit, and loopback-only publishing.

### Fixed

- Align English and Persian tool-count documentation and version badge with the 1.0.0 metadata.
- Extend the live smoke test to cover the category paper-source metadata tool.


### Added

- Initial scaffold: repo-standard toolkit governance, LICENSE, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, CONVENTIONS, CHANGELOG
- Initial implementation of the Ganjoor MCP Server
- Basic API endpoints for handling MCP requests
- Documentation for the server and its usage

## [0.1.0] - 2026-10-15

### Added

- Added to the official MCP registry for public access
- Documentation for the server and its usage with new registry features

## [0.1.1] - 2026-10-23

### Updated 

- Update README.md