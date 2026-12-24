# SPECTRE documentation implementation 0001 instruction

Implementation-ID: wiki-xray-spectre-docs/0001
Target-Path: ./wiki/
Created: 20261224T160125Z
Evidence-Mode: LOCAL
Depends-On: NONE
Provider-Evidence: NONE

## Inputs and authority

| Input | Kind | Required | Purpose |
| --- | --- | --- | --- |
| Human request for protocol 1.0.1 | `LOCAL` | Yes | Limit SPECTRE to tracking and normative evidence. Leave engineering decisions to the project. |
| `AGENTS.md` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `README.md` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `protocol/SPECTRE-PROTOCOL.md` | `LOCAL` | Yes | Release source and rule placement. |
| `wiki/README.md` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/package.json` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/scripts/verify-protocol.mjs` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/scripts/test-protocol.mjs` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/scripts/publish-protocol.mjs` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/src/pages/concepts.md` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/src/pages/installation.md` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/src/pages/example.md` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/src/pages/versioning.md` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/src/pages/protocol/index.md` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |

## Provider pins

NONE

## Objective

Document and verify the 1.0.1 evidence rules

## Changes to implement

| Change ID | Requirement | Compatibility | Local owner | Validation |
| --- | --- | --- | --- | --- |
| C01 | Document the 1.0.1 release, examples and scope of external evidence. Keep release extraction counts accurate. | Preserve record formats | `wiki-xray-spectre-docs` | Compare current version labels and module count against the canonical source. Check the locally built download byte for byte. |
| C02 | Check the scope of the rules in selected runtime modules and protect against regression to blanket capture requirements. | Preserve record formats | `wiki-xray-spectre-docs` | Test altered rules and the missing version case, then run all protocol checks and the wiki build. |

## Implementation steps

After the canonical 1.0.1 wording is available, align the public documentation, release checker and tests with it. Verify the generated download locally.

## Validation

From `wiki/` run `npm run check:protocol`, `npm run test:protocol` and `npm run build`. Compare the built protocol to the canonical bytes and run `git diff --check`.

## Compatibility and human review

Review the release text and examples alongside the new rules. Keep the stable latest-release URL and the existing module and template layout.

## Completion criteria

Demonstrate both changes with the checks above. Record observed outcomes for review.

## Out of scope

Project-specific exceptions, changes to decision or stopping rules, upgrades of installed copies, deployment and publishing to external services.

## Blockers

None.
