# SPECTRE implementations

Protocol-Version: 1.0.0
Protocol-SHA256: 5a90409736ecc8357b3a4e93530fffd94c8c008bcc3ed48a16351b450eb046a7
Protocol: [.agents/spectre/runtime/SPECTRE-PROTOCOL.md](.agents/spectre/runtime/SPECTRE-PROTOCOL.md)

This is the live ledger: targets, providers and implementations. Archived rows live in the __archive folders' ARCHIVE.md files.

## Targets

| Target | Label | Path | Status | Reason |
| --- | --- | --- | --- | --- |
| `harness` | Harness | `./harness/` | `ACTIVE` | Registered by harness/0001, which creates this new project |
| `protocol` | Protocol | `./protocol/` | `ACTIVE` | Registered by protocol/0001 |
| `repository` | Repository | `./` | `ACTIVE` | Repository governance bootstrap |
| `wiki-xray-spectre-docs` | SPECTRE documentation | `./wiki/` | `ACTIVE` | Registered by wiki-xray-spectre-docs/0001 |

## Providers

## Implementations

### `harness`

| ID | Title | Instruction | State | Result | Evidence mode | Decision or status |
| --- | --- | --- | --- | --- | --- | --- |
| `harness/0001` | Review ledger decisions locally | [Instruction](.agents/spectre/implementations/harness/0001-IMPL-INSTR.md) | `PLANNED` | — | `LOCAL` | Needs revise after upgrade to 1.0.0. Planned for SPECTRE 2.x. |

### `protocol`

| ID | Title | Instruction | State | Result | Evidence mode | Decision or status |
| --- | --- | --- | --- | --- | --- | --- |
| `protocol/0001` | Define the SPECTRE 1.0.1 evidence boundary | [Instruction](.agents/spectre/implementations/protocol/0001-IMPL-INSTR.md) | `ACCEPTED` | [Result](.agents/spectre/implementations/protocol/0001-IMPL-RESULT.md) | `LOCAL` | Human reply "Accepted." on 2026-12-24; reviewed protocol/0001@561e55ca1ca4, wiki-xray-spectre-docs/0001@f8d35490a52b. |

### `repository`

| ID | Title | Instruction | State | Result | Evidence mode | Decision or status |
| --- | --- | --- | --- | --- | --- | --- |
| `repository/0001` | Install SPECTRE | [Instruction](.agents/spectre/implementations/repository/0001-IMPL-INSTR.md) | `ACCEPTED` | [Result](.agents/spectre/implementations/repository/0001-IMPL-RESULT.md) | `LOCAL` | Human requested installation of SPECTRE. |

### `wiki-xray-spectre-docs`

| ID | Title | Instruction | State | Result | Evidence mode | Decision or status |
| --- | --- | --- | --- | --- | --- | --- |
| `wiki-xray-spectre-docs/0001` | Document and verify the 1.0.1 evidence rules | [Instruction](.agents/spectre/implementations/wiki-xray-spectre-docs/0001-IMPL-INSTR.md) | `ACCEPTED` | [Result](.agents/spectre/implementations/wiki-xray-spectre-docs/0001-IMPL-RESULT.md) | `LOCAL` | Human reply "Accepted." on 2026-12-24; reviewed protocol/0001@561e55ca1ca4, wiki-xray-spectre-docs/0001@f8d35490a52b. |
