# Product Specification — HOTT Ventures Waste System

## 1. Product objective

Provide a unified platform to coordinate waste generators, collection teams, aggregation and recovery facilities, processors, buyers and institutional partners. The system must support HOTT Ventures' own operations first while allowing controlled onboarding of third-party actors.

## 2. User groups and permissions

### Platform super administrators
Manage platform configuration, organisations, role templates, service zones, material categories, system-wide reporting, integrations and audit access.

### HOTT operations administrators
Manage HOTT service areas, customers, collection schedules, teams, facilities, pricing and operational performance.

### Households
Create a profile, request a pickup, view collection status, see accepted materials, access service history and view eligible payments or rewards.

### Businesses and institutions
Manage one or more premises, request one-off or scheduled collections, view service agreements, download collection records and access authorised reports.

### Collectors and collection teams
View assigned jobs, update job status, navigate to pickup points, capture material categories and weights, upload proof and record exceptions. They must only access assigned or explicitly shared work.

### Aggregators and facility operators
Record incoming loads, verify weights, classify and grade materials, manage stock, record sorting and processing batches, and dispatch materials.

### Recyclers and buyers
Maintain buyer profiles, publish material requirements, request quotations, place orders, confirm deliveries and access transaction documents.

### County, corporate and NGO partners
View only approved locations, programmes and aggregated performance data. Access must be explicitly scoped and auditable.

### Finance officers
Review payment records, approve eligible payouts, reconcile provider callbacks, record expenses and export finance reports. Finance permissions must be separated from ordinary operations permissions.

## 3. Application workspaces and page inventory

### A. Public website
- Home: mission, service coverage, how it works and calls to action.
- Services: household, business and institutional waste services.
- Materials: accepted material categories and preparation guidance.
- Circular economy: recovery, compost, BSF and azolla value chains.
- Marketplace preview: material categories and buyer/seller onboarding.
- About and contact: HOTT Ventures profile and contact channels.
- Sign in / register: route users to the correct workspace.

### B. Customer portal
- Overview: upcoming pickups, recent collections and account notices.
- Profile and premises: contact details, addresses, geolocation and access notes.
- Request collection: material categories, estimated quantities, photos, preferred date and access instructions.
- Schedule: recurring service preferences and upcoming bookings.
- Tracking: request status, assigned team where appropriate and completion evidence.
- History: completed pickups, weights, receipts and service records.
- Payments / rewards: eligible charges, receipts and payout history.
- Support: issue reporting and service feedback.

### C. Collector / field workspace
- My day: assigned jobs, priority and route sequence.
- Job details: customer, location, materials expected and access notes.
- Navigation: map and route guidance.
- Pickup verification: actual material categories, weights, photos, timestamp and location capture.
- Exceptions: customer unavailable, unsafe access, contamination, incorrect estimate or partial collection.
- Transfer / handover: receiving facility, load reference and custody confirmation.
- Earnings: approved job fees and payout status, if enabled.
- Offline queue: locally saved actions awaiting synchronisation.

### D. Facility ERP
- Facility overview: today's intake, throughput, stock, pending dispatches and alerts.
- Gate intake: supplier/collector, vehicle or load reference, gross/tare/net weights and arrival evidence.
- Inspection: material category, grade, contamination, rejection or acceptance decision.
- Sorting: split an incoming load into material streams with quantity reconciliation.
- Inventory: stock by material, grade, location, batch and ownership.
- Processing: record activity, inputs, outputs, by-products, losses, labour and operating costs.
- Quality control: grading rules, inspection results and rejected stock.
- Storage locations: yards, bays, bins and warehouse locations.
- Dispatch: buyer, order, material batch, quantity, transport and proof of delivery.
- Reports: intake, throughput, yield, stock ageing, losses and facility profitability.

### E. Recycling marketplace
- Buyer and seller onboarding with approval checks.
- Seller listings with material, grade, quantity, location, minimum order and indicative price.
- Buyer requirements and requests for quotation.
- Quote negotiation and acceptance.
- Purchase orders and delivery scheduling.
- Dispatch and receipt confirmation.
- Invoice and payment status.
- Dispute and cancellation workflow.
- Marketplace moderation and transaction audit.

### F. Super Admin and finance
- Executive dashboard with operational and financial KPIs.
- User, organisation and role administration.
- Service zones, wards and facility configuration.
- Material catalogue, units, grades and pricing rules.
- Collection job monitoring and exception queues.
- Facility and inventory oversight.
- Marketplace approvals and transaction monitoring.
- Payment reconciliation, refunds and payouts.
- Expenses, commissions and financial exports.
- Notification templates and integration health.
- Audit logs, access reviews and system settings.

### G. County / corporate / partner analytics
- Service coverage map and reporting boundaries.
- Collections by period, location, generator type and material.
- Recovery, recycling and diversion metrics with definitions.
- Facility throughput and destination summaries.
- Programme or contract performance.
- Downloadable, permission-scoped reports.
- Data-quality indicators and reporting-period filters.

### H. Organic-waste operations
- Organic intake: source, weight, contamination, moisture or other configured measurements.
- Compost: batch creation, recipe/input records, turning or treatment events, maturation, quality checks and finished-product stock.
- BSF: production batch, substrate inputs, lifecycle events, harvest weights, frass outputs and quality records.
- Azolla: pond/unit, batch, growth and harvest records, contamination checks and storage.
- Feed formulation: ingredient batches, formula version, production quantity and quality checks. Formulations must be reviewed by qualified personnel before commercial use.
- Farm supply: orders, stock allocation, delivery, customer and payment records.
- Traceability: link outputs to source inputs and processing batches.

## 4. Core workflows and state models

### Collection request
Draft → Submitted → Reviewed → Scheduled → Assigned → En route → Collected / Partially collected → Received at facility → Closed.

Alternative terminal states: Cancelled, Rejected, Failed. Every state transition must record actor, timestamp and reason where relevant.

### Material intake
Expected → Weighed → Inspected → Accepted / Partially accepted / Rejected → Sorted → Stocked.

### Inventory
Available stock is created only from accepted and reconciled intake or approved production outputs. Transfers, adjustments, processing consumption and dispatches must be recorded as immutable ledger movements. Corrections use reversal/adjustment entries rather than silently overwriting history.

### Marketplace order
Draft → Quoted → Accepted → Fulfilment scheduled → Dispatched → Received → Invoiced → Paid → Closed. Include Cancelled and Disputed paths.

### Payment
Initiated → Pending provider confirmation → Confirmed / Failed / Reversed → Reconciled. A browser redirect or client-side success message is not proof of payment. Provider callbacks and transaction references must be verified server-side.

## 5. Material catalogue

Support configurable categories rather than hard-coded assumptions. Initial categories may include:
- Plastics, separated by polymer/type and grade where known
- Paper and cardboard
- Glass
- Ferrous and non-ferrous metals
- E-waste, with controlled handling workflows
- Textiles
- Organic / biodegradable waste
- Mixed residual waste

Each material definition should specify accepted units, grading options, handling guidance, pricing eligibility and whether it can be accepted at each facility.

## 6. Key dashboards and measurements

Operational:
- Requests received, scheduled, completed and overdue
- Collection completion rate and missed pickups
- Quantity collected by material and zone
- Facility intake versus field-reported quantity
- Sorting throughput, processing yield and losses
- Stock on hand, ageing and dispatch pipeline

Commercial:
- Sales by material, buyer and period
- Average realised price by grade
- Collection and processing cost
- Gross margin by service, facility and product
- Outstanding invoices and payout liabilities

Impact:
- Material recovered and sent to verified destinations
- Organic waste processed by pathway
- Residual waste and contamination rates
- Diversion indicators with transparent calculation methods

Do not publish carbon savings or equivalent environmental claims until calculation methodology, factors, boundaries and data quality are documented.

## 7. Non-functional requirements

- Responsive layouts for low-cost Android phones, tablets and desktop.
- Low-bandwidth and offline-tolerant field experience.
- Secure authentication, role-based access and organisation boundaries.
- Encryption in transit and appropriate protection at rest.
- Audit trail for sensitive operations.
- Accessible forms, readable typography and clear status indicators.
- Search, filtering, pagination and export controls for large datasets.
- Backups, restore testing, monitoring and incident procedures.
- Data retention and consent policies appropriate to applicable Kenyan law.
- Swahili and English readiness; additional languages can follow.

## 8. Acceptance criteria for the first operational release

1. A customer can submit a collection request and see its status.
2. An administrator can schedule and assign that request to a collector.
3. A collector can complete a pickup and submit quantity and evidence.
4. A facility operator can receive the load and record verified weights.
5. Stock changes are traceable through inventory ledger entries.
6. An administrator can view the request-to-facility chain and export a report.
7. Role restrictions prevent users from viewing or changing unauthorised records.
8. Duplicate submissions and payment callbacks do not create duplicate jobs or transactions.
