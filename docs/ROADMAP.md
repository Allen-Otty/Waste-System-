# Development Roadmap — HOTT Ventures Waste System

## Delivery strategy: frontend first, backend last

Build and review the complete user experience with realistic mock data before implementing backend services. This allows the page structure, navigation, responsive behaviour, visual language and role-specific workflows to be agreed before API and database decisions are locked in.

The frontend phase must clearly distinguish interactive prototypes from connected functionality. No mock payment, login, collection or inventory action should be represented as a real transaction.

## Phase 1 — Frontend experience and design system

Deliverables:
- HOTT Ventures visual system: forest green, leaf green, blue accents and warm neutral surfaces.
- Responsive public website and cinematic editorial hero.
- Magnetic headline interaction, with reduced-motion and touch-device support.
- Responsive navigation and mobile drawer.
- Customer portal UI prototype.
- Collector / field app UI prototype.
- Facility ERP UI prototype.
- Recycling marketplace UI prototype.
- Super Admin and finance dashboard UI prototype.
- County, corporate and partner analytics UI prototype.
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
- Click-through collection request and assignment journeys.
- Collector pickup and facility handover prototype.
- Facility intake, sorting, inventory and dispatch prototype.
- Marketplace listing, quotation and order prototype.
- Finance and reporting prototypes.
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

1. Complete the public landing page and review the design direction.
2. Build the role-specific frontend workspaces using mock data.
3. Validate the key collection, facility and marketplace journeys.
4. Obtain approval of the frontend and API data requirements.
5. Start backend implementation only after that approval.

## Release discipline

- Work on the `develop` branch and use feature branches for substantial changes.
- Run type checks, linting and build validation before merge.
- Keep mock/demo states visibly distinct from connected production states.
- Preserve working functionality when extending the frontend.
- Review migrations, backups and payment callbacks before production changes.
- Update this roadmap as priorities and scope are approved.
