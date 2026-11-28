# Source and adaptation record

## Upstream

| Item | Value |
| --- | --- |
| Skill | `frontend-design` |
| Repository | `anthropics/skills` |
| Path | `skills/frontend-design` |
| URL | <https://github.com/anthropics/skills/tree/main/skills/frontend-design> |
| Registry page | <https://www.skills.sh/anthropics/skills/frontend-design> |
| Retrieved | 2026-11-28 |
| Upstream SKILL.md blob | `a5333457c414d20d625f307df945842c0952ecc3` |
| Licence | Apache-2.0 (full text in `LICENSE.txt`) |
| Security audits | Gen Agent Trust Hub, Socket, Snyk - all passed at review time |

## Review performed

- Full contents read and reviewed before installation.
- Text-only skill: one `SKILL.md` and one licence file. No scripts, binaries, network
  calls, or install steps.
- Prompt-injection scan for "ignore previous instructions", system-prompt references,
  exfiltration, and destructive shell commands: no matches.
- Licence verified as Apache-2.0 and retained unmodified.

## Changes made for IndiaData

The upstream skill encourages a distinctive, sometimes bold or risky visual identity.
IndiaData needs a professional, trustworthy, data-centric product, so the adaptation:

1. Rewrote the frontmatter `name`/`description` for the IndiaData context.
2. Replaced the "design studio / take aesthetic risk" framing with an explicit
   constraint block tied to `AGENTS.md` and `docs/UI-DESIGN.md`.
3. Added non-negotiable rules: never fabricate data in the UI; label demonstration
   data; missing is not zero; provenance travels with data; units and periods always
   visible; never imply government affiliation; accessibility as a requirement; no
   dark patterns.
4. Retained the useful craft guidance (typography, structure, colour meaning, motion,
   copy, process, restraint) and re-grounded it in public-data display.
5. Added IndiaData-specific guidance for charts and data surfaces, and a self-critique
   step that requires actually rendering and inspecting the result.

The upstream licence and copyright notice are preserved in `LICENSE.txt`. No upstream
text is relicensed; the adapted file remains under Apache-2.0 terms.
