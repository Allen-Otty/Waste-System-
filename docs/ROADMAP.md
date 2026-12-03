# Development Roadmap — HOTT Ventures Waste System

## Delivery approach

Build a usable operational product in small releases. Each phase should end with working, tested workflows rather than disconnected screens. Keep a development branch, review changes and preserve existing functionality.

## Phase 0 — Product and technical foundation

Deliverables:
- Confirm HOTT operating model, first service area and pilot facility.
- Confirm user roles, material categories, units and service rules.
- Confirm hosting, budget, payment-provider and mapping choices.
- Create repository conventions, environment setup and CI checks.
- Establish design system and responsive navigation.
- Define API standards, audit-event conventions and data ownership.

Exit criteria:
- Approved product specification and architecture.
- Running development environment.
- Authentication and organisation model design reviewed.
- Initial database schema and test strategy agreed.

## Phase 1 — Core platform and customer collection

Deliverables:
- Registration, login and role-based access.
- Customer and organisation profiles.
- Premises and service-zone management.
- Material catalogue and accepted-material rules.
- Collection request form and request history.
- Admin request queue, scheduling and assignment.
- Basic notifications and audit trail.

Exit criteria:
- Customer request can be created, scheduled, assigned and tracked.
- Permission tests cover each initial role.
- Admin can filter and export collection requests.

## Phase 2 — Collector field operations

Deliverables:
- Collector/team profiles and assignment inbox.
- Job details, status transitions and route/map view.
- Pickup weights, material breakdown and evidence capture.
- Exceptions and partial-collection handling.
- Offline-tolerant local queue and synchronisation.
- Facility handover and receipt reference.

Exit criteria:
- A collector can complete a job on a mobile device.
- Retry/synchronisation does not duplicate events.
- Field and facility quantities remain separately recorded.

## Phase 3 — Facility ERP and traceable inventory

Deliverables:
- Facility and storage-location setup.
- Gate intake and weigh ticket.
- Inspection, acceptance and rejection.
- Sorting and material grading.
- Batch-based inventory and movement ledger.
- Processing runs, yields, by-products and losses.
- Dispatch and delivery records.

Exit criteria:
- A collected load can be received, sorted, stocked and dispatched with traceable records.
- Inventory cannot be changed without a ledger movement.
- Weight and stock reconciliation reports are available.

## Phase 4 — Marketplace and finance

Deliverables:
- Buyer and seller onboarding.
- Material listings and buyer requirements.
- Quotations, purchase orders and fulfilment.
- Invoices and payment status.
- M-Pesa integration in a test environment, followed by controlled production rollout.
- Payout, commission, expense and reconciliation workflows.

Exit criteria:
- A buyer order can reserve stock, dispatch material and close with reconciled payment records.
- Provider callbacks are verified and idempotent.
- Finance roles and approval limits are tested.

## Phase 5 — HOTT organic-waste value chains

Deliverables:
- Organic intake and contamination records.
- Compost batch and production tracking.
- BSF batch and lifecycle tracking.
- Azolla production and harvest tracking.
- Feed-formulation records with appropriate review controls.
- Finished-product inventory and farm/customer orders.

Exit criteria:
- Inputs, outputs, losses and product stock are traceable by batch.
- Product quality and safety checks can be recorded.
- No unverified production or environmental claims are generated.

## Phase 6 — Analytics, partners and expansion

Deliverables:
- Operational and financial dashboards.
- County and institutional reporting with scoped access.
- Corporate and programme reports.
- Improved route optimisation and service-zone planning.
- WhatsApp/SMS enhancements and partner APIs.
- Native mobile app assessment and implementation if justified.
- Multi-facility and multi-county configuration.

Exit criteria:
- Reports reconcile to underlying operational records.
- Partner access is scoped and audited.
- Expansion can be configured without duplicating the application.

## First pilot recommendation

Start with one defined service area, a small set of material categories, one operating team and one receiving facility. Pilot the complete chain before expanding user groups or geography.

Pilot measurements:
- Requests created and completed.
- Pickup punctuality and failed-pickup reasons.
- Field-to-facility weight variance.
- Material contamination and rejection rates.
- Sorting yield and inventory accuracy.
- Cost per collection and cost per kilogram/tonne.
- Sales realisation by material grade.
- Customer and collector satisfaction.

Set numerical targets only after baseline operating data is collected.

## Immediate next implementation tasks

1. Agree the pilot service area, first facility and initial material categories.
2. Scaffold the web frontend and backend in separate, clearly documented application directories.
3. Implement identity, organisations, roles and permissions.
4. Implement customer premises and collection request workflow.
5. Build the admin scheduling and collector assignment flow.
6. Add field pickup verification and facility intake.
7. Add automated tests around permissions, state transitions and duplicate submissions.

## Release discipline

- Use feature branches and pull requests.
- Run formatting, linting, type checks and tests before merge.
- Review database migrations and backups before production changes.
- Use staging with test payment credentials.
- Keep a changelog and update this roadmap when scope or priorities change.
