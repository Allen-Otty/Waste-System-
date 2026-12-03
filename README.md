# HOTT Ventures Waste System

A digital circular-economy platform for managing waste from generation and collection through aggregation, recovery, processing, marketplace sales and verified environmental reporting.

The platform is being designed for HOTT Ventures to operate its own waste-management activities while also supporting approved collectors, recovery facilities, recyclers, buyers, institutions and county partners.

> **Project status:** Product definition and architecture documentation. Application implementation and integrations are not yet represented as complete.

## Vision

Build one connected system that makes waste measurable, traceable and commercially useful. Every material movement should have a recorded source, responsible actor, weight or quantity, status and destination.

The system will take inspiration from publicly documented circularity platforms such as M-taka, while implementing HOTT Ventures' own workflows, brand, operating model and organic-waste value chains. It is not intended to copy M-taka's private software or internal implementation.

## Core applications

| Application / workspace | Main users | Purpose |
|---|---|---|
| Customer portal / app | Households, businesses, institutions | Request collections, view service history, track waste and payments |
| Collector / field app | Collection teams, aggregators | Receive jobs, navigate routes, verify pickups, capture weights and evidence |
| Facility ERP | HOTT operators, MRF teams | Record intake, sorting, grading, stock, processing, losses and dispatch |
| Recycling marketplace | Recovery facilities, recyclers, buyers | List available materials, request quotations, negotiate and record sales |
| Super Admin | HOTT administrators and finance | Manage users, operations, pricing, approvals, payments, access and reporting |
| Partner analytics | Counties, organisations and approved partners | View authorised service, recovery and impact reports |

## End-to-end operating workflow

1. A household, business or institution registers a waste collection request or follows a scheduled service.
2. The system assigns the job to an eligible collection team.
3. The collector records pickup details, material categories, estimated or verified weights, location and supporting photos where appropriate.
4. The receiving facility confirms intake and reconciles differences between collection and facility weights.
5. Facility staff sort and grade materials, then record stock movements and processing batches.
6. Recovered materials or products are listed for sale or dispatched against a buyer order.
7. Payments, collector payouts, facility costs and sales are reconciled.
8. Dashboards produce operational, financial and environmental reports from verified records.

## Product modules

- Identity, organisations, roles and permissions
- Customer accounts and service subscriptions
- Collection requests, schedules and service zones
- Collector teams, assignments, routes and proof of collection
- Material taxonomy, weighing, grading and quality control
- Facility intake, inventory, processing batches and dispatch
- Recycling marketplace, quotations, orders and buyer records
- M-Pesa and other payment-provider integration
- Finance, expenses, commissions and reconciliation
- Organic-waste processing records
- County, corporate and partner reporting
- Notifications, audit logs and document management

## HOTT Ventures differentiators

In addition to conventional recyclable-material workflows, the product specification includes dedicated organic-waste value chains:

- Organic waste intake and contamination checks
- Compost and organic fertiliser production records
- Black soldier fly (BSF) production and lifecycle records
- Azolla production and feed-formulation records
- Farm input supply, distribution and customer orders
- Future material recovery facility (MRF) expansion

Plastic-to-fuel is a possible future research and feasibility workstream only. It is not assumed to be an approved, operational or included production process.

## Proposed technology

The final stack should be validated against the implementation and hosting constraints before development. The current proposal is:

- **Web:** Next.js and TypeScript, responsive and installable as a PWA
- **API:** Django REST Framework
- **Database:** PostgreSQL with PostGIS for geographic data
- **Maps:** OpenStreetMap-compatible mapping and routing services
- **Mobile:** PWA-first; consider Flutter when native capabilities justify it
- **Payments:** M-Pesa Daraja integration, with provider callbacks and reconciliation
- **Files:** S3-compatible object storage for evidence and documents
- **Messaging:** SMS, email and WhatsApp integrations where approved
- **Deployment:** Web frontend on Vercel or equivalent; API and database on managed cloud infrastructure

## Architecture principles

1. One shared backend and source of truth for users, jobs, materials, inventory and transactions.
2. Role-based access control and organisation-level data boundaries.
3. Traceability from source collection to final dispatch or processing outcome.
4. Offline-tolerant field workflows with safe synchronisation and duplicate protection.
5. Auditable changes to weights, prices, stock, payments and approvals.
6. API-first design so web, mobile and partner integrations use the same business rules.
7. Privacy by design: users see only the records they are authorised to access.
8. Build in phases; do not present planned features as already operational.

## Documentation

- [Product specification](docs/PRODUCT_SPEC.md)
- [System architecture](docs/ARCHITECTURE.md)
- [Development roadmap](docs/ROADMAP.md)

## Initial delivery sequence

1. Foundation: authentication, organisations, roles, material catalogue and service zones.
2. Waste operations: customer requests, assignments, field collection and facility intake.
3. Facility ERP: sorting, grading, inventory, processing and dispatch.
4. Commercial operations: marketplace, orders, payments and financial reconciliation.
5. Circular economy: compost, BSF, azolla and farm supply workflows.
6. Reporting and expansion: county/partner dashboards, mobile enhancements and integrations.

## Project governance

- Keep implementation work on a dedicated development branch and merge reviewed changes into the default branch.
- Preserve working functionality when extending the platform.
- Require tests for permissions, inventory movements, payment callbacks and reconciliation.
- Keep secrets and credentials out of source control.
- Record major technical and product decisions in the docs directory.

## Contributing

The repository currently contains the product definition and planning documents. As implementation begins, add setup instructions, environment variable documentation, test commands and deployment procedures that match the actual codebase.

## Reference

M-taka's publicly available website and solution descriptions are used as product research references. HOTT Ventures' workflows and implementation must be independently designed and verified.

- [M-taka official website](https://mtaka.co.ke/)
