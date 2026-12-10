# Lumora Customer Browser Testing

## Run

From the public website repository in PowerShell:

    powershell -NoProfile -ExecutionPolicy Bypass -File scripts/test-store-browser.ps1 -KeepEvidence

The launcher installs a pinned Playwright version in a temporary
directory outside the project.

A locally installed Chrome or Edge browser is required.
Internet access is required for the temporary npm installation.

The browser runs using independent contexts and a temporary
loopback-only development server.

Do not use real customer information during testing.

## Current test coverage

- 18 responsive shopping scenarios.
- Six viewport widths.
- Arabic, Hebrew and English.
- Three cart persistence and removal scenarios.
- Three search and category scenarios.
- Three product detail and favorite scenarios.
- Three checkout journey scenarios.
- Two short viewport scenarios.
- Selected privacy and network request checks.

Total: 32 browser scenarios.

## Important limitations

The preserved runner is a snapshot of V19E.

Its expected test counts and selectors may need deliberate updates
when new commercial workflows are implemented.

It tests the development preview, not production order processing.

It does not establish real mobile keyboard usability,
human customer acceptance, live authorization, backend security,
complete accessibility, or commercial readiness.

The customer data checks inspect selected browser storage surfaces
and observed network attempts, not all possible privacy mechanisms.

A successful build or browser run is not release approval.

The separate Lumora work system is outside the test scope.

## Release gate

All existing release readiness policies remain applicable.

The initial commercial release remains blocked until required
commercial workflows and their applicable acceptance checks pass.
