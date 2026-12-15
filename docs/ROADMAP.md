# Development Roadmap — HOTT Ventures Waste System

## Research-aligned pilot priority (15 December 2026)

The M-taka Western Kenya and Vihiga insight reports inform the proposed pilot. Report findings are survey evidence, not verified HOTT operating data. Vihiga's priority is community-led micro-collection and decentralised composting, using existing groups rather than assuming smartphone adoption or a central facility. Kisumu, Kakamega, Homa Bay and Migori should have configurable operating models.

- [x] Prototype county selection, aggregate community group membership, women in paid roles, PPE coverage, organic intake and simulated compost stages.
- [ ] Review prototype with community leaders, waste pickers and farmers; define assisted registration, transparent prices, safeguarding, grievance handling and household sorting guidance.
- [ ] Move community groups, micro-collection, livelihood support, and compost into the first operational pilot alongside identity and collection. Do not wait for the full marketplace or central facility ERP.
- [ ] Add offline-safe assisted field entry, SMS/USSD/WhatsApp provider feasibility, verified weights, payouts, consent, duplicate protection and scoped county reporting. Channel options in the demo do not send messages.
- [ ] Confirm suitable sites, operators, collection costs, product safety and quality review, and farmer demand before handling real waste. Ellfarm is a potential partner only; no partnership is assumed.
- [ ] Baseline and track paid participation, picker income, PPE coverage, household sorting/compost adoption, accepted organics, contamination and timely payments. Separate outputs from outcomes; do not extrapolate survey percentages into HOTT impact claims.
- [ ] Later: marketplace, EPR evidence and reporting requirements, financing partnerships, BSF and azolla, subject to validation and approvals.

The frontend-first review gate remains. Do not represent browser-only demo records as operational or enable live payments or production changes without separate review.

## Delivery strategy: frontend first, backend last

Build and review the complete user experience with realistic mock data before implementing backend services. This allows the page structure, navigation, responsive behaviour, visual language and role-specific workflows to be agreed before API and database decisions are locked in.

The frontend phase must clearly distinguish interactive prototypes from connected functionality. No mock payment, login, collection or inventory action should be represented as a real transaction.

## Phase 1 — Frontend experience and design system

Deliverables:
- HOTT Ventures visual system: forest green, leaf green, blue accents and warm neutral surfaces.
- Responsive public website and cinematic editorial hero.
- Magnetic headline interaction, with reduced-motion and touch-device support.
- Responsive navigation and mobile drawer.
- [x] Customer portal UI prototype with local sample request creation.
- [x] Collector / field workspace prototype with local job record creation.
- [x] Facility ERP prototype with local intake/batch creation.
- [x] Recycling marketplace prototype with local listing creation.
- [x] Super Admin prototype with local organisation/review record creation.
- [x] County and partner prototype with local draft/report creation.
- [x] Shared search, status filters, responsive role navigation and demo-state messaging.
- [x] GitHub Actions TypeScript and Vite build check.
- Organic-waste workflow UI prototypes for compost, BSF and azolla.
- Reusable buttons, forms, tables, cards, status labels, navigation and dashboard components.
- Consistent loading, empty, error and permission-denied states.

Exit criteria:
- All major workspaces have responsive page layouts.
- Core navigation and prototype interactions work with mock data.
- Keyboard focus and reduced-motion behaviour are supported.
- Mobile layouts are reviewed at narrow viewport widths.
- User approves the frontend structure before backend implementation begins.

## Phase 2 — Frontend workflow validation

Deliverables:
- Refine customer pickup request fields, service windows and premises details.
- Add collector route-stop completion, exception reporting and facility handover interactions.
- Add facility weigh-in, material grading, stock movement and dispatch interactions.
- Add marketplace listing detail, offers, reservation and order status journeys.
- Expand superadmin verification and county reporting detail views.
- Add finance and reporting prototypes.
- Mock datasets covering normal, empty, delayed, failed and disputed states.
- Feedback round and design corrections.

Exit criteria:
- End-to-end journeys can be demonstrated without backend services.
- Role-specific navigation and permissions are clearly represented in the UI.
- Data fields and state transitions are documented for API design.

## Phase 3 — Backend foundation

Begin only after the frontend and workflow specification are reviewed.

Deliverables:
- Django REST Framework project and API conventions.
- PostgreSQL and PostGIS.
- Authentication, organisations, memberships, roles and permissions.
- Material catalogue, units, grades, facilities and service zones.
- Audit events, file upload strategy and API documentation.
- Development, staging and production configuration.

Exit criteria:
- Secure authentication and organisation boundaries pass tests.
- Core API contracts match the approved frontend data requirements.
- Database migrations and backup procedures are documented.

## Phase 4 — Connect collection and field operations

Deliverables:
- Customer profiles, premises and collection requests.
- Schedules, assignments and collector teams.
- Pickup evidence, weights, material breakdown and exception handling.
- Offline-safe field synchronisation and idempotent event handling.
- Facility intake and reconciliation.

Exit criteria:
- A customer request can move through assignment, pickup and facility receipt.
- Field and facility weights are both retained and reconciled.
- Permissions and state transitions are tested.

## Phase 5 — Facility ERP, marketplace and finance

Deliverables:
- Sorting, grading, batch inventory and immutable stock movement ledger.
- Processing runs, output yield, losses and dispatch.
- Buyer/seller onboarding, listings, quotations and purchase orders.
- Invoices, payment attempts, verified M-Pesa callbacks and reconciliation.
- Payouts, expenses, commissions and finance reports.

Exit criteria:
- A material batch can be traced from intake through processing and dispatch.
- Stock cannot change without a ledger event.
- Payment retries and callbacks cannot create duplicate transactions.

## Phase 6 — Organic value chains and partner analytics

Deliverables:
- Organic intake and contamination checks.
- Compost production batches and finished-product stock.
- BSF lifecycle and harvest records.
- Azolla production and harvest records.
- Feed formulation records with appropriate quality review.
- Farm/customer orders and distribution.
- County, institutional and corporate reporting with scoped access.

Exit criteria:
- Inputs, outputs, losses and product stock are batch-traceable.
- Partner reports reconcile to source records.
- Environmental metrics use documented calculation methods.

## Phase 7 — Pilot, integrations and expansion

Deliverables:
- Pilot in one agreed service area with one operating team and receiving facility.
- Maps, SMS, email and WhatsApp integrations as approved.
- Mobile/PWA offline enhancements.
- Operational monitoring, backups and restore tests.
- Multi-facility and multi-county configuration.
- Training materials and operating procedures.

Pilot measurements:
- Requests created and completed.
- Pickup punctuality and failed-pickup reasons.
- Field-to-facility weight variance.
- Contamination and rejection rates.
- Sorting yield and inventory accuracy.
- Cost per collection and cost per kilogram/tonne.
- Sales realisation by material grade.
- Customer and collector satisfaction.

Set numerical targets only after baseline operating data is collected.

## Immediate next tasks

1. Review the public landing page and six role-based workspace previews.
2. Refine each role's detailed workflows and edge states using mock data.
3. Validate the customer-to-collector-to-facility journey and the marketplace order journey.
4. Review [the frontend workflow specification](FRONTEND_WORKFLOWS.md) and confirm the required fields and state transitions.
5. Obtain explicit approval of the frontend and API data requirements.
6. Start backend implementation only after that approval.

## Release discipline

- Work on the `develop` branch and use feature branches for substantial changes.
- Run type checks, linting and build validation before merge.
- Keep mock/demo states visibly distinct from connected production states.
- Preserve working functionality when extending the frontend.
- Review migrations, backups and payment callbacks before production changes.
- Update this roadmap as priorities and scope are approved.
