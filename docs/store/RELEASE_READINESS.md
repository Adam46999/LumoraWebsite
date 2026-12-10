# Lumora Store - Release Readiness Standard

Version: 1.0
Status: Active development policy

## Core principle

Commercial readiness takes priority over feature count.
Build and validate complete essential workflows before expanding scope.
A successful build or unit test suite is not evidence of usability,
security, customer satisfaction, or production readiness.

## Mandatory workflow

1. Identify the real customer or administrator need.
2. Define measurable acceptance criteria.
3. Implement the smallest complete useful workflow.
4. Run automated regression and domain tests.
5. Exercise the actual browser workflow.
6. Test mobile and desktop interactions.
7. Evaluate administrator and customer usability.
8. Test relevant failure and recovery scenarios.
9. Review authorization, privacy and data integrity.
10. Correct discovered issues and repeat affected tests.
11. Record evidence and obtain acceptance.
12. Expand only after the required readiness gate passes.

## Progressive disclosure

- Show only operational and relevant capabilities.
- Hide unfinished sections.
- Prioritize the most frequent actions.
- Reveal advanced settings only when requested or relevant.
- Avoid duplicate controls and unnecessary explanations.
- Use contextual guidance instead of overwhelming onboarding.
- Minimize taps, typing and navigation without sacrificing safety.
- Validate usability with actual interaction rather than assumptions.

## Release states

NOT_STARTED
IMPLEMENTED
AUTOMATED_TESTED
BROWSER_VERIFIED
MOBILE_VERIFIED
UX_VERIFIED
SECURITY_VERIFIED
ACCEPTED
RELEASE_READY

These states describe distinct evidence requirements.
A state must not be claimed solely because an earlier state passed.
Inapplicable checks require a documented reason.
Missing evidence remains pending.
A new regression invalidates affected acceptance evidence.

## Initial commercial release scope

Required vertical workflows:

1. Administrator authorization.
2. Product creation, editing and management.
3. Product publication and safe public catalog.
4. Customer product discovery and product details.
5. Cart and checkout.
6. Trusted order creation and validation.
7. Administrator order processing.
8. Stock handling and availability.
9. Independent financial records where required.
10. Failure recovery and end-to-end verification.

Advanced promotions, recommendations, comparisons and other
non-essential capabilities may remain deferred until the initial
commercial workflows are accepted.

The 39 approved feature records remain preserved.
Approval of a feature does not require inclusion in the first release.

## Product editor acceptance gate

Functional:
- Create a name-only draft.
- Save an optional valid price.
- Edit an existing draft without duplication.
- Find an existing product.
- Preserve saved drafts after reload.
- Handle storage errors without silent data loss.
- Prevent accidental publication.

Usability:
- Primary action is immediately discoverable.
- No irrelevant or unfinished options are displayed.
- Name and price are easy to enter on mobile.
- Advanced details remain collapsed initially.
- Stock and supplier fields appear conditionally.
- Validation messages are clear and near affected fields.
- Save feedback is visible and understandable.
- Existing drafts are easy to locate and edit.
- Keyboard does not obscure essential actions.
- Layout remains usable with long product names.
- Primary controls have adequate touch targets.
- No horizontal overflow on supported mobile widths.

Failure and recovery:
- Empty name.
- Invalid price.
- Invalid quantity.
- Rapid repeated save.
- Accidental navigation.
- Refresh during editing.
- Corrupted or unavailable storage.
- Concurrent tab changes.
- Browser back navigation.

Commercial readiness:
- Real authorization is independently verified.
- Persistent storage is reliable and recoverable.
- Product records comply with the approved catalog contract.
- Publication requires complete and valid product information.
- Private operational data is not exposed to customers.
- No dependency on the separate Lumora work system.

## Current evidence

V17B:
- Automated tests: 95 passed.
- Admin preview build: passed.
- Website build: passed.
- Production preview exclusion: passed for tested build.
- Browser workflow: pending.
- Mobile workflow: pending.
- Administrator UX acceptance: pending.
- Customer catalog acceptance: pending.
- Real authorization: pending.
- Persistent backend: pending.
- Publication readiness: pending.
- Full quality report: pending.

Current release status: BLOCKED.

Local preview must not contain real operational or customer data.

## Release rule

No public release while a required security, integrity,
functional, usability or recovery acceptance gate remains unresolved.

Never label an untested feature as complete.
Never use the number of implemented features as a readiness metric.

## Evidence requirements

Record the tested version, device, viewport, workflow,
expected behavior, observed behavior and result.

Use PASS, FAIL, PENDING or justified NOT_APPLICABLE.

Screenshots alone do not prove functional correctness.
Unit tests alone do not prove usability.
Development-only visibility is not authorization.

## Next milestone

Product editor usability and recovery validation.

Do not expand the feature set until the current workflow
has been exercised and its observed defects are addressed.



<!-- LUMORA_RELEASE_FIRST_V17C -->

## Mandatory Release-First Development Policy

### Primary objective

Deliver a complete, reliable, commercially usable initial release
before expanding the store with nonessential features.

Feature count is not a measure of readiness.

All previous quality requirements remain applicable.
Where requirements differ, preserve the stricter safety requirement.

### Development cycle

For every essential workflow:

1. Identify the actual administrator or customer need.
2. Define measurable acceptance criteria.
3. Implement the smallest complete useful workflow.
4. Run automated regression tests.
5. Exercise the real browser interaction.
6. Verify mobile and desktop usability.
7. Evaluate actual administrator and customer experience.
8. Test relevant errors, interruptions and recovery.
9. Verify applicable security and data integrity.
10. Correct observed defects.
11. Repeat affected tests.
12. Record evidence and obtain acceptance.

Do not expand nonessential features while the current essential
workflow has unresolved acceptance defects.

Dependencies required to complete a workflow may be implemented
before its final acceptance.

### Progressive disclosure

- Show only operational and relevant features.
- Hide unfinished administrative sections.
- Present the most frequent actions first.
- Reveal additional options only when needed.
- Minimize unnecessary typing, taps and navigation.
- Prefer contextual guidance to lengthy instructions.
- Evaluate comfort through real interaction.
- Avoid duplicated controls and unnecessary visual complexity.

### Initial commercial release

The first release must prioritize complete essential workflows:

- Secure administrator authorization.
- Product creation, editing and publication.
- Reliable catalog storage and recovery.
- Customer product discovery and details.
- Cart and checkout.
- Trusted order creation.
- Administrator order processing.
- Stock and availability.
- Required independent financial records.
- End-to-end commercial verification.

Advanced capabilities may be deferred.

All 39 approved features remain preserved in the roadmap.

### Acceptance evidence

Track separately:

- Implementation.
- Automated testing.
- Browser verification.
- Mobile verification.
- Administrator usability.
- Customer usability.
- Security verification.
- Data integrity.
- Recovery testing.
- Final acceptance.

A successful build does not establish usability.
Unit tests do not establish production readiness.
Screenshots do not establish functional correctness.
Development-only visibility is not authorization.
Missing evidence must remain pending.

### Current product editor acceptance gate

Verify the following using actual browser interactions:

- Name-only draft creation.
- Optional valid price.
- Existing draft editing without duplication.
- Search and retrieval.
- Saved draft persistence after refresh.
- Invalid name, price and quantity handling.
- Conditional stock and supplier fields.
- Advanced details collapsed by default.
- Repeated save interaction.
- Accidental navigation.
- Refresh during unsaved editing.
- Concurrent tab modifications.
- Unavailable or corrupted storage.
- Browser back navigation.
- Mobile keyboard and save button interaction.
- Long product names.
- No horizontal overflow.
- Comfortable touch targets.
- Clear save feedback.
- No accidental publication.

Record device, viewport, tested version, expected behavior,
observed behavior and result.

### Current evidence baseline

- Automated tests previously reported: 95/95.
- Admin preview build previously reported: PASS.
- Website build previously reported: PASS.
- Actual administrator acceptance: PENDING.
- Actual mobile workflow acceptance: PENDING.
- Customer workflow acceptance: PENDING.
- Secure authorization: PENDING.
- Persistent commercial backend: PENDING.
- End-to-end commercial acceptance: PENDING.

Public release remains BLOCKED.

Local preview data must remain fictional.

<!-- END_LUMORA_RELEASE_FIRST_V17C -->
