# Protocol implementation 0001 result

Implementation-ID: protocol/0001
Instruction: ./0001-IMPL-INSTR.md
Evidence-Mode: LOCAL

## Change dispositions

| Change ID | Disposition | Implementation | Validation |
| --- | --- | --- | --- |
| C01 | IMPLEMENTED | Set version 1.0.1 and scoped §3 to SPECTRE files, local references, evidence and target paths. | Checked references.md and validation.md for real path containment and rejection of escaping symbolic links. |
| C02 | IMPLEMENTED | Defined normative inputs in §6 and aligned checks 16 and 18 in §13. | Inspected both cases below and verified the extracted planning, implementation and revision rules. |

## Outcome

The 1.0.1 source separates validation observations from the material that defines a requirement.

## Inputs consumed

Human request for SPECTRE 1.0.1 and the local inputs `AGENTS.md`, `README.md`, `protocol/SPECTRE-PROTOCOL.md`, `wiki/scripts/check-protocol.mjs`, `wiki/scripts/verify-protocol.mjs`. No provider inputs.

## Project changes

`protocol/SPECTRE-PROTOCOL.md` only. No runtime files edited.

## Exported change contract

| Change ID | Semantic change | Compatibility | Downstream action |
| --- | --- | --- | --- |
| C01 | Project build, run and test choices remain with the project. | Existing formats preserved | Keep all SPECTRE references within the installation. |
| C02 | A project's use of a dependency alone does not determine the evidence mode. | Existing formats preserved | Pin external authorities used to define required behavior or acceptance. |

## Validation

From `wiki/`, `npm run check:protocol` verified 23 modules, three templates and routing. Compared `extractRelease` for the working copy and Git baseline 8d15ae3. Only references, plan, implement, revise and validation module bodies changed. The templates, router, installation pointer and sequential batch rules matched exactly. `git diff --check` passed.

Manual rule checks showed that a local requirement tested using a linked library can remain LOCAL. When an external specification defines the expected behavior, the instruction needs a pinned provider capture. A reference resolving outside the installation still fails containment. The result identity and provider pin rules are unchanged. These were checks of the protocol text and extracted modules.

## Deviations from instruction

None.

## Remaining human review

Review the scope of §§3 and 6 against checks 16 and 18. Release documentation and full wiki verification follow separately.

## Reproducibility

Node 24.18.0 and npm 11.16.0. Canonical 1.0.1 source SHA-256 `e0736d406843a7a0d55766d5ea9f7ebb6513db2c1c6b34bb00e392cc1dba440b`. Repeat the instruction's checks in this repository. Installed copies remain pinned.
