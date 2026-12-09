# Website architecture and initial domain foundation

## Observed integration points

- App.jsx renders the current service landing page.
- Header.jsx implements the primary navigation.
- SidebarMenu.jsx implements mobile navigation.
- LanguageContext provides ar, he, en and RTL/LTR.
- index.css defines the existing Lumora brand tokens.
- AdminPanel is an existing website administration surface.
- Firebase configuration was withheld from the audit snapshot.
- Local Firestore rules are not verified deployed rules.

## Proposed architecture

Keep the store under src/store in the existing website.

Use isolated domain logic, data adapters, UI, administration,
localization and scoped styling.

Plan shareable store and product routes with verified
production hosting support before integration.

Use the existing language provider and brand tokens.

Keep store inventory and finance independent.

## Initial implemented scope

- Integer minor-unit currency arithmetic.
- Product publication and variant validation.
- Local availability and quantity assessment.
- Supplier lead-time validation.
- Explicit public presentation projection.
- Localized product name contract.
- Automated domain tests.

All product fixtures are test data only.

## Important limitations

No customer UI, Firestore access or order creation is implemented.

The public projection is not an authorization mechanism.

Browser calculations are advisory only.

Trusted backend validation, stock reservation, tax, promotions,
payment, order modification, refunds and fulfillment are pending.

Product variant dimensions and attributes require a later
catalog specification.

Localized monetary formatting needs further edge-case and
visual testing. Decimal arithmetic uses integer minor units.

Public launch remains blocked.
