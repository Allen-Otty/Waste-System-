# System Architecture — HOTT Ventures Waste System

## 1. Architecture overview

Use a modular, API-first architecture with one authoritative backend and relational database. Separate user workspaces are frontends over shared business services; they must not maintain competing copies of inventory, payment or collection state.

Proposed logical flow:

Customer / Collector / Facility / Marketplace / Admin / Partner interfaces
→ API gateway and authentication
→ Domain services
→ PostgreSQL + PostGIS
→ Object storage, payment provider, maps and messaging providers

## 2. Proposed stack

| Layer | Proposed technology | Responsibility |
|---|---|---|
| Web application | Next.js + TypeScript | Public site and role-based workspaces |
| API | Django REST Framework | Business rules, validation and integrations |
| Database | PostgreSQL | Transactional records |
| Geospatial | PostGIS | Premises, service zones, routes and facility locations |
| Mapping | OpenStreetMap-compatible provider | Map display and routing |
| Background jobs | Celery with Redis or equivalent | Notifications, exports, scheduled tasks and provider retries |
| File storage | S3-compatible object storage | Pickup evidence, documents and reports |
| Payments | M-Pesa Daraja adapter | STK Push, callbacks, payouts where eligible |
| Messaging | SMS, email and WhatsApp providers | Operational notifications |
| Hosting | Managed web hosting plus cloud API/database | Deployable, monitored environments |

This is a proposal, not a record of already provisioned services. Confirm hosting, cost, provider availability and operational support before committing to a production stack.

## 3. Backend domain modules

Organise the API into bounded modules:
- Identity and access: users, organisations, memberships, roles, permissions.
- Customers and premises: generator profiles, service locations and agreements.
- Service operations: requests, schedules, assignments, routes and job events.
- Materials: taxonomy, grades, units, acceptance rules and price lists.
- Weighing and quality: scale records, inspection, contamination and verification.
- Facilities: facility profiles, zones, intake and handovers.
- Inventory: batches, locations, transfers, adjustments and stock ledger.
- Processing: production runs, input/output reconciliation, yield and by-products.
- Marketplace: listings, buyer requirements, quotations, orders and fulfilment.
- Finance: charges, invoices, payments, payouts, expenses and reconciliation.
- Organic operations: compost, BSF, azolla, formulations and farm supply.
- Reporting: scoped queries, exports and metric definitions.
- Notifications and audit: message queue, templates and immutable activity records.

## 4. Core data model

Initial entities (fields and relationships will be refined during implementation):

- User, Role, Permission, Organisation, OrganisationMembership
- CustomerProfile, Premises, ServiceAgreement, ServiceZone
- CollectionRequest, CollectionSchedule, CollectionAssignment, JobEvent
- CollectorTeam, Vehicle, RouteStop, PickupEvidence
- Material, MaterialGrade, UnitOfMeasure, PriceRule
- WeighbridgeTicket, Inspection, Load, LoadLine, Handover
- Facility, FacilityZone, StorageLocation
- InventoryBatch, InventoryMovement, StockReservation
- ProcessingRun, ProcessingInput, ProcessingOutput, QualityCheck
- BuyerProfile, SellerProfile, Listing, Quote, PurchaseOrder, Delivery
- Invoice, PaymentAttempt, PaymentTransaction, Payout, Expense, Reconciliation
- OrganicBatch, CompostBatch, BSFBatch, AzollaBatch, FeedFormula, FarmOrder
- Notification, Attachment, AuditEvent, ReportDefinition

Use stable IDs, timestamps, status history and organisation/facility scope. Store quantities with explicit units and sufficient decimal precision. Avoid ambiguous free-text material names in transactional records.

## 5. Traceability and inventory integrity

- Assign a unique reference to each collection, load, intake ticket, inventory batch, processing run and dispatch.
- Link incoming batches to their source collection or supplier.
- Link sorting outputs to the incoming batch and record rejected/residual quantities.
- Link processing inputs and outputs to a processing run.
- Link dispatch lines to the exact stock batches consumed.
- Use append-only inventory movements for receipts, transfers, consumption, adjustments and dispatch.
- Require a reason and authorised actor for stock adjustments.
- Reconcile field weights against facility weights; preserve both values and the variance.
- Use idempotency keys for retryable job creation and payment callback processing.

## 6. Security and tenancy

The platform may host multiple independent organisations. Implement organisation-level access boundaries and facility/zone scoping. HOTT super administrators may have cross-organisation oversight; ordinary users should not.

Security controls:
- Secure password/session handling and optional multi-factor authentication for privileged roles.
- Server-side permission checks on every sensitive API operation.
- Short-lived access tokens or secure session cookies.
- Secrets stored in environment/secret management, never committed.
- Rate limiting and abuse protection for public endpoints.
- Signed or time-limited access for private file uploads/downloads.
- Audit events for role changes, prices, weights, stock, payments and exports.
- Backup encryption, restore drills and incident response procedures.

## 7. Offline field operations

The field app should support selected actions during intermittent connectivity:
- Download only assigned jobs and minimum necessary customer information.
- Save pickup forms and evidence in a local pending queue.
- Give each locally created event a unique client-generated idempotency key.
- Synchronise when connectivity returns.
- Resolve conflicts through explicit server rules; never silently overwrite a verified weight or closed job.
- Show pending, synced and failed states clearly.

## 8. Payments

Create a provider-independent payment interface so the platform is not coupled to one payment provider.

For M-Pesa:
- Initiate payment from the backend.
- Store request and provider correlation identifiers.
- Verify callback authenticity and transaction details according to provider requirements.
- Process callbacks idempotently.
- Keep payment attempts separate from confirmed transactions.
- Reconcile provider statements against internal ledgers.
- Support refunds and reversals as separate ledger events.

Never store M-Pesa PINs or treat client-side UI status as proof of settlement.

## 9. Integrations

- Maps/geocoding/routing: abstract provider configuration and retain coordinates with source/accuracy metadata.
- SMS/email/WhatsApp: queue messages and track delivery state; obtain required consent.
- File storage: private buckets, content validation and lifecycle policies.
- Accounting/export: produce auditable CSV/PDF exports initially; consider formal accounting integration later.
- Partner APIs: use scoped API credentials, rate limits and explicit data-sharing agreements.

## 10. Deployment environments

Maintain separate development, staging and production environments. Each environment needs isolated database, storage, secrets and payment credentials. Production migrations must be reviewed and backed up. Add health checks, structured logs, error monitoring and scheduled backup verification before public launch.

## 11. Architecture decisions still to confirm

- Exact cloud VPS/database provider and monthly budget.
- Whether a PWA is sufficient for the first collector release or native Flutter is required.
- Payment flows: customer fees, collector payouts, marketplace settlement and refunds.
- Offline map and route requirements.
- Legal and operational requirements for handling e-waste and other controlled waste streams.
- Data retention, consent and county/partner data-sharing arrangements.
