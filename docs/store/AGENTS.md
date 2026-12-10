# Lumora Store Development Instructions

For every store-related addition, modification or improvement:

1. Read docs/store/MASTER_STANDARD.md.
2. Read docs/store/QUALITY_GATE.md.
3. Read all relevant store documentation.
4. Inspect the live repository before editing.
5. Review every criterion in docs/store/criteria.json.
6. Identify scope, risks, edge cases and commercial opportunities.
7. Implement with mobile-first usability and premium visual quality.
8. Verify actual behavior and document evidence.
9. Generate a change-specific quality report.
10. Update PROJECT_STATUS.md and CHANGE_LOG.md.

Do not equate BUILD=PASS with implementation acceptance.
Do not claim visual, security or functional verification without evidence.
Do not modify unrelated systems without approval.
Do not deploy changes with unresolved mandatory checks.
Do not remove or weaken these instructions silently.

Existing project instructions continue to apply.

<!-- LUMORA_WEBSITE_BOUNDARIES_V1 -->

Store development is restricted to:

C:\vite-react-tailwind-ready\vite-react-tailwind-ready

Never perform store development inside lumora-work.

Before every store change, also read:

- docs/store/PROJECT_BOUNDARIES.md
- docs/store/BUSINESS_REQUIREMENTS.md
- docs/store/BUSINESS_DECISIONS.json
- docs/store/FEATURE_REGISTRY.json
- docs/store/ROADMAP.json
- docs/store/PROJECT_STATUS.md

Preserve all approved features and quality criteria.

Do not invent decisions for unresolved requirements.
Update feature implementation and verification statuses
only when supported by actual evidence.

<!-- END_LUMORA_WEBSITE_BOUNDARIES_V1 -->



<!-- LUMORA_RELEASE_FIRST_AGENT_V17C -->

## Store release-first development instructions

For Lumora Store development, read and follow:

docs/store/RELEASE_READINESS.md

Prioritize a complete, commercially usable initial release.
Do not maximize feature count before validating essential workflows.
Use actual browser, mobile, administrator and customer evidence.
Preserve progressive disclosure and hide unfinished features.
Never claim acceptance without supporting evidence.
Preserve all existing security and quality requirements.

<!-- END_LUMORA_RELEASE_FIRST_AGENT_V17C -->
