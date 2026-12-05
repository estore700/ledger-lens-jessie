# iBia public landing page

## Build
- Replace the blank `/` page with a complete, single-page iBia marketing experience: responsive navigation, the supplied headline and capability line, a product-style financial dashboard illustration, accounting/BI/audit capability sections, Jessie, unified operations, audiences, pricing, final CTA, and footer.
- Match the supplied references: white canvas, dark charcoal type, deep green iBia identity, restrained neutral surfaces, compact square-edged controls, and a polished editorial fintech feel. Keep the product illustration self-contained and do not add a dashboard or backend.
- Present the four verified monthly plans and the business/seat limits and included capabilities shown in the supplied pricing reference. Make plan data easy to update; show annual rates as “To be configured” because none are verified.
- Use meaningful in-page navigation and working responsive menu behavior. Do not invent account flows, contact details, legal destinations, testimonials, statistics, or certifications; clearly identify unavailable destinations/details for configuration.
- Set app-specific home-page metadata, keep the page accessible and performance-friendly, and add/adjust focused tests for the landing page and its routing if existing test patterns support them.

## Technical details
- Keep the implementation on the existing TanStack Start and Tailwind v4 stack. Build the landing page at `src/routes/index.tsx`, with reusable local page sections and centralized design tokens in `src/styles.css`.
- No database, authentication, payment integration, new routes, or third-party assets. Use semantic tokens and existing UI primitives where appropriate.
- Validate the main page and mobile navigation, inspect preview/build diagnostics, and commit the completed changes.
