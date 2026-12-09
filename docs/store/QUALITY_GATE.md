# Mandatory Store Quality Gate

## Before implementation

1. Read the current project files and all store standards.
2. Define the customer goal, business goal and implementation scope.
3. Review every criterion in criteria.json.
4. Identify risks, dependencies and edge cases.
5. Define acceptance tests and evidence requirements.
6. Record assumptions and unresolved business decisions.

## During implementation

- Preserve existing functionality and authorization boundaries.
- Prefer simple, maintainable, mobile-first implementation.
- Review visual hierarchy, accessibility and commercial usefulness.
- Keep changes scoped and reversible.
- Never silently weaken security or skip known failure cases.

## After implementation

Create a change-specific JSON report using the current registry.

Each criterion must have exactly one result:
PASS, FAIL, NOT_TESTED, BLOCKED or N/A.

PASS requires actual evidence.
N/A requires a specific explanation.
All other states require an explanation and follow-up action.

A successful build is not proof of good UX,
correct security, successful payment or visual quality.

Review screenshots and browser behavior for visual changes.
Real-device usability must not be reported as passed unless tested.

Document improvement opportunities not included in the current scope.

## Release policy

Any FAIL, BLOCKED or NOT_TESTED result prevents release approval.

A change may remain on a development branch while unresolved
checks are being addressed.

The report validator checks report completeness and declared
status. It cannot independently establish evidence truthfulness.

Never bypass the gate by falsely declaring a criterion N/A.

The initial framework does not activate Git hooks or CI.
Mandatory integration into the release workflow is a later step.