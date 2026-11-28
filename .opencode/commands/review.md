---
description: Independent review of architecture, security, code quality, and data integrity.
agent: security-reviewer
subagent: false
---

Review the following for IndiaData:

$ARGUMENTS

If no target is given, review the current uncommitted changes.

## Review dimensions

1. Architecture and contracts.
2. Security: secrets, client bundles, endpoints, validation, abuse resistance.
3. Data integrity: provenance, units, missing values, incompatible comparisons.
4. Code quality and maintainability.
5. Error handling and edge cases.
6. Tests and regressions.

## Rules

- Read-only: do not edit files.
- Report findings in severity order with file and line references and evidence.
- Separate verified findings from suspicions.
- State what was not reviewed.

## Output

Summary, findings table (severity, location, issue, impact, recommendation),
data-integrity notes, residual risk, and recommended next actions.
