# Lumora Store Master Standard

Version: 1.0.0

The store is a revenue-critical commercial product.
Every change must improve or preserve customer experience,
commercial effectiveness, accessibility, security and reliability.

The machine-readable source of truth is criteria.json.

All criteria must be considered for every store change.
A criterion may be N/A only with an explicit justification.

No developer or assistant may claim that the existence of this
standard proves actual implementation quality.

Do not use visual polish to hide costs, mislead customers,
pressure purchases or compromise performance.

Do not introduce unrelated changes without approval.

Review the quality gate, customer experience requirements,
security requirements and current project status before coding.

## UX - User Experience

- **UX-01**: Every screen has one clear primary purpose.
- **UX-02**: Minimize unnecessary decisions, steps and typing.
- **UX-03**: Use progressive disclosure for secondary information.
- **UX-04**: Preserve user context, selections and navigation history.
- **UX-05**: Provide clear feedback for every meaningful action.
- **UX-06**: Make recovery, correction and cancellation easy.
- **UX-07**: Avoid unnecessary dialogs and interruptions.
- **UX-08**: Use clear, natural and concise customer-facing language.

## UI - Premium Visual Design

- **UI-01**: Respect and extend the Lumora brand identity.
- **UI-02**: Use consistent typography, spacing and design tokens.
- **UI-03**: Apply intentional color, contrast, borders and shadows.
- **UI-04**: Create polished and balanced layouts.
- **UI-05**: Maintain consistent product image presentation.
- **UI-06**: Avoid visual clutter and excessive decoration.
- **UI-07**: Design empty, loading, success and error states.
- **UI-08**: Review visual quality at every supported breakpoint.

## MOB - Mobile First and Ergonomics

- **MOB-01**: Design mobile layouts before desktop adaptations.
- **MOB-02**: Target at least 44px touch areas for primary controls.
- **MOB-03**: Prioritize comfortable thumb reach.
- **MOB-04**: Respect device safe areas and virtual keyboards.
- **MOB-05**: Prevent unintended horizontal overflow.
- **MOB-06**: Keep sticky actions from obscuring content.
- **MOB-07**: Preserve scroll position and natural back navigation.
- **MOB-08**: Test narrow screens, zoom and orientation changes.

## CRO - Conversion Optimization

- **CRO-01**: Make the next purchase action obvious.
- **CRO-02**: Communicate product value and suitability clearly.
- **CRO-03**: Minimize friction from discovery through checkout.
- **CRO-04**: Show complete costs before order confirmation.
- **CRO-05**: Reduce unnecessary registration requirements.
- **CRO-06**: Preserve carts and recover interrupted journeys.
- **CRO-07**: Offer relevant alternatives without distracting users.
- **CRO-08**: Measure conversion hypotheses rather than assume success.

## PSY - Customer Psychology and Trust

- **PSY-01**: Address likely customer questions and objections.
- **PSY-02**: Communicate genuine product benefits.
- **PSY-03**: Use only authentic reviews and trust signals.
- **PSY-04**: Never invent scarcity, discounts or popularity.
- **PSY-05**: Avoid pressure, deceptive urgency and dark patterns.
- **PSY-06**: Make delivery, returns and support understandable.
- **PSY-07**: Give customers confidence and control.

## VIS - Visual Hierarchy

- **VIS-01**: Prioritize information by customer importance.
- **VIS-02**: Make price and purchase actions easy to identify.
- **VIS-03**: Distinguish primary, secondary and destructive actions.
- **VIS-04**: Use typography, placement and spacing intentionally.
- **VIS-05**: Avoid competing calls to action.
- **VIS-06**: Make layouts understandable at a glance.

## MOT - Motion and Micro-interactions

- **MOT-01**: Provide meaningful pressed and active states.
- **MOT-02**: Confirm successful actions through subtle feedback.
- **MOT-03**: Use smooth and purposeful transitions.
- **MOT-04**: Respect prefers-reduced-motion.
- **MOT-05**: Avoid animation-driven layout shifts.
- **MOT-06**: Avoid distracting or repeated attention effects.
- **MOT-07**: Prefer performant transform and opacity animations.

## PERF - Performance

- **PERF-01**: Avoid unnecessary dependencies and bundle growth.
- **PERF-02**: Optimize responsive images and loading priorities.
- **PERF-03**: Reserve media dimensions to prevent layout shifts.
- **PERF-04**: Avoid unnecessary renders and duplicate requests.
- **PERF-05**: Use appropriate caching and code splitting.
- **PERF-06**: Test slow networks and lower-powered devices.
- **PERF-07**: Target LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.
- **PERF-08**: Distinguish lab measurements from real-user metrics.

## A11Y - Accessibility

- **A11Y-01**: Target WCAG 2.2 AA accessibility.
- **A11Y-02**: Use semantic elements and accessible names.
- **A11Y-03**: Support keyboard navigation and visible focus.
- **A11Y-04**: Ensure appropriate text and control contrast.
- **A11Y-05**: Do not communicate state using color alone.
- **A11Y-06**: Manage dialog focus and restore focus on close.
- **A11Y-07**: Support screen readers, zoom and reduced motion.

## I18N - Localization

- **I18N-01**: Support Arabic, Hebrew and English.
- **I18N-02**: Support RTL and LTR using logical CSS properties.
- **I18N-03**: Translate all customer-facing states and errors.
- **I18N-04**: Handle mixed-direction prices, phone numbers and text.
- **I18N-05**: Check long translations and narrow layouts.
- **I18N-06**: Use locale-aware currency and number formatting.

## EDGE - Edge Cases and Recovery

- **EDGE-01**: Handle empty and unavailable data.
- **EDGE-02**: Handle slow, failed and interrupted network requests.
- **EDGE-03**: Handle rapid taps and repeated submissions.
- **EDGE-04**: Handle refresh, back navigation and reopening.
- **EDGE-05**: Handle stale prices and unavailable inventory.
- **EDGE-06**: Handle simultaneous actions and concurrent updates.
- **EDGE-07**: Preserve recoverable user input.
- **EDGE-08**: Never display success before confirmed persistence.

## SEC - Security and Privacy

- **SEC-01**: Treat client input and client-calculated totals as untrusted.
- **SEC-02**: Enforce authorization at the trusted backend boundary.
- **SEC-03**: Use least-privilege Firestore rules.
- **SEC-04**: Keep customer and administrative records private.
- **SEC-05**: Never expose privileged credentials or payment secrets.
- **SEC-06**: Validate prices, quantities, discounts and order transitions.
- **SEC-07**: Use trusted payment providers without storing card details.
- **SEC-08**: Consider abuse, replay, injection and unauthorized access.
- **SEC-09**: Test denied access as well as allowed access.

## DATA - Data Integrity

- **DATA-01**: Use integer minor units for monetary calculations.
- **DATA-02**: Prevent duplicate orders and financial records.
- **DATA-03**: Use transactional operations where atomicity is required.
- **DATA-04**: Preserve historical order prices and product snapshots.
- **DATA-05**: Define valid state transitions and audit trails.
- **DATA-06**: Handle inventory reservation and concurrent purchasing.
- **DATA-07**: Define cancellation, refund and reconciliation behavior.

## COM - Commerce Logic

- **COM-01**: Define product variants and availability clearly.
- **COM-02**: Calculate prices, taxes, discounts and delivery consistently.
- **COM-03**: Distinguish pending, confirmed and failed payments.
- **COM-04**: Make order status and fulfillment understandable.
- **COM-05**: Define cancellation, return and refund workflows.
- **COM-06**: Review applicable commercial and consumer obligations.
- **COM-07**: Do not assume unresolved business rules.
- **COM-08**: Keep store inventory and service inventory boundaries clear.

## SEO - Search Visibility

- **SEO-01**: Use descriptive product titles and metadata.
- **SEO-02**: Provide stable and shareable product URLs.
- **SEO-03**: Use accurate product structured data when applicable.
- **SEO-04**: Define indexing, canonical and multilingual behavior.
- **SEO-05**: Avoid indexing private customer or admin pages.

## ANA - Analytics

- **ANA-01**: Define measurable success criteria before implementation.
- **ANA-02**: Track meaningful discovery and checkout funnel events.
- **ANA-03**: Avoid duplicate analytics events.
- **ANA-04**: Never send unnecessary personal information.
- **ANA-05**: Respect applicable consent and privacy requirements.
- **ANA-06**: Use real evidence before claiming conversion improvements.

## ARCH - Architecture and Maintainability

- **ARCH-01**: Separate presentation, domain logic and data access.
- **ARCH-02**: Reuse existing components and design conventions.
- **ARCH-03**: Avoid duplicated business rules and unnecessary abstraction.
- **ARCH-04**: Keep modules focused and testable.
- **ARCH-05**: Document decisions, contracts and data models.
- **ARCH-06**: Plan safe migration and rollback paths.
- **ARCH-07**: Support future growth without speculative complexity.

## REG - Regression Protection

- **REG-01**: Inspect existing implementation before changing it.
- **REG-02**: Identify affected modules and dependencies.
- **REG-03**: Keep unrelated changes outside the approved scope.
- **REG-04**: Protect existing services, booking, admin and finance.
- **REG-05**: Do not weaken existing security rules.
- **REG-06**: Preserve compatibility with existing production data.
- **REG-07**: Verify scoped diffs and relevant regression tests.

## QA - Quality Assurance

- **QA-01**: Review every standard for applicability before editing.
- **QA-02**: Define acceptance criteria and expected evidence.
- **QA-03**: Run relevant unit, integration and browser tests.
- **QA-04**: Review actual screenshots for visual changes.
- **QA-05**: Test real-device ergonomics where necessary.
- **QA-06**: Never claim a test passed without evidence.
- **QA-07**: Record failures, blockers and untested requirements.
- **QA-08**: Block release when required checks remain unresolved.
- **QA-09**: Review additional improvement opportunities.
