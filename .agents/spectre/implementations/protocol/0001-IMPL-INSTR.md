# Protocol implementation 0001 instruction

Implementation-ID: protocol/0001
Target-Path: ./protocol/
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
| `wiki/scripts/check-protocol.mjs` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |
| `wiki/scripts/verify-protocol.mjs` | `LOCAL` | Yes | Project guidance, documentation or verification contract. |

## Provider pins

NONE

## Objective

Define the SPECTRE 1.0.1 evidence boundary

## Changes to implement

| Change ID | Requirement | Compatibility | Local owner | Validation |
| --- | --- | --- | --- | --- |
| C01 | Set Protocol-Version to 1.0.1 and limit §3 containment to managed references, evidence and target ownership. | Preserve record formats | `protocol` | Compare the extracted rules with the previous source and check path containment, including escaping symbolic links. |
| C02 | Define normative inputs by their role in §6 and align §13 checks 16 and 18. Retain pins for external authorities and let the project govern execution. | Preserve record formats | `protocol` | Check LOCAL validation against a project requirement and a separate case where an external specification defines expected behavior. Verify capture and result identity rules. |

## Implementation steps

Update the canonical protocol and its runtime blocks. Check extraction against the previous source and confirm that the templates, router, installation pointer and batch rules are unchanged.

## Validation

Run `npm run check:protocol` from `wiki/`. Compare both releases using `extractRelease` and inspect the rules supplied to plan, implement, revise and validation. Run `git diff --check`.

## Compatibility and human review

Review the distinction between an authority for required behavior and the environment used to verify it. Keep current result, target and provider formats.

## Completion criteria

Demonstrate both changes with the checks above. Record observed outcomes for review.

## Out of scope

Project-specific exceptions, changes to decision or stopping rules, upgrades of installed copies, deployment and publishing to external services.

## Blockers

None.
