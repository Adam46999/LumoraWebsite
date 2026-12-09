# Store Security Standard

Treat all browser-supplied data as untrusted.

Trusted backend logic must determine final prices,
discounts, inventory effects and payment confirmation.

Define roles and permission boundaries before data integration.
Use explicit allow rules and test unauthorized access.

Separate public product data from private order data.
Do not store sensitive card data in the application.

Plan idempotency, atomic inventory updates,
audit history and reconciliation.

Never deploy weakened rules to make a feature work.
Never expose secrets in reports or repository documentation.

Payment provider, backend architecture and final data model
remain unresolved until business and architecture discovery.