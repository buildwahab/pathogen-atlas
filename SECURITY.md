# Security Policy

## Supported versions

Pathogen Atlas is a static educational web application. Security fixes are applied on the `main` branch of this repository.

| Version / branch | Supported |
|------------------|-----------|
| `main` | Yes |
| Older commits / forks | Best effort only |

## Scope

This project currently:

- Serves a Next.js front end with static pathogen content and 3D assets
- Does **not** require application environment secrets for the default v1 feature set
- Does **not** implement user authentication, payments, or a backend database in v1

Even so, dependency issues, supply-chain problems, and unsafe contribution practices matter. Please report them.

## Reporting a vulnerability

**Do not open a public GitHub issue for security vulnerabilities.**

Prefer one of these private channels:

1. **GitHub Security Advisories** (preferred): use [Report a vulnerability](https://github.com/buildwahab/pathogen-atlas/security/advisories/new) on this repository.
2. If advisories are unavailable, open a private contact with the repository owner via GitHub and mark the message as a security report.

Please include:

- A clear description of the issue and impact
- Steps to reproduce, or a proof of concept if safe to share
- Affected versions, commit SHAs, or deployment URLs when known
- Any suggested mitigations

## Response expectations

- You should receive an acknowledgement when maintainers are available
- We will investigate and, when appropriate, prepare a fix before public disclosure
- Coordinated disclosure is appreciated; please allow reasonable time for a patch

## Non-security bugs

Functional bugs, content errors, and feature requests belong in [GitHub Issues](https://github.com/buildwahab/pathogen-atlas/issues) using the provided templates.

## Dependency updates

Automated dependency pull requests may be opened by Dependabot. Maintainers review and merge those when CI is green and the change is low risk.
