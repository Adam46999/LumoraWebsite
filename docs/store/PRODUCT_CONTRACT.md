# Product contract V8

## Supported local domain fields

- Stable product and category IDs.
- ASCII product slug for future shareable routes.
- Optional brand.
- Arabic, Hebrew and English product content.
- Independent product publication and variant availability.
- Multiple configurable option groups.
- Unique option combinations per variant.
- Variant-specific price and normalized measurement.
- Optional image and video references.
- Primary product image.
- Benefits, usage, suitable and unsuitable surfaces.
- Safety information and product FAQs.

## Decisions and limits

A simple product does not require optional descriptive fields
or option groups.

Measurements use integer ml, g or piece units.

Current limits are provisional engineering safeguards:
6 option groups, 50 values per group, 250 variants and
20 media references per product.

These limits can be reviewed as the catalog develops.

All public projections use explicit field allowlists.

## Pending before publication

- Product slug uniqueness across the catalog.
- Database schema and trusted authorization.
- Safe media upload and authorized hosting.
- Human review of actual labels and safety instructions.
- Product-specific regulatory and commercial requirements.
- Draft editor and publication readiness validation.
- Product imagery requirements and before/after associations.
- Unit price calculations and display.
- Search, filters and product routes.
- Actual inventory reservations and supplier confirmation.

This contract is not a complete publication gate.
It does not create live products or allow public purchasing.
