# Frontend workflow specification

This document describes the current browser-only prototypes. Every record is illustrative and is held in component state; refreshing the page resets the demo. These actions do not call an API, send a notification, charge a customer or change a real operational record.

## 1. Customer portal

Purpose: allow households, businesses and institutions to manage premises and request collection.

Prototype screens and actions:
- View upcoming pickups, completed services, estimated material quantities and a clearly marked demo balance.
- Search and filter service requests.
- Create a pickup/premises demo record with a title, location or notes, and optional quantity/reference.
- Review the resulting request row in the current browser session.

Backend fields to confirm later:
- Customer/organisation ID, premises ID, service address and map point.
- Waste stream, container/bag count, estimated quantity and unit.
- Requested service window, recurrence, access instructions and contact preference.
- Request status, assigned collector/team, pickup evidence and facility handover reference.

## 2. Collector workspace

Purpose: support independent collectors and HOTT collection teams in the field.

Prototype screens and actions:
- View assigned route/job examples and collection progress indicators.
- Search and filter jobs.
- Record a collection/job demo entry with title, area/route notes and optional quantity/reference.

Backend fields to confirm later:
- Collector organisation, team, assigned route and stop sequence.
- Job assignment, planned time window and service location.
- Arrival/departure events, collected streams, container counts and measured weights.
- Photo/signature evidence, exception reason, offline event ID and sync state.
- Facility destination and receiving acknowledgement.

## 3. Facility ERP

Purpose: record incoming materials and manage recovery operations.

Prototype screens and actions:
- View intake batches, processing quantities, inventory lots and dispatch queue examples.
- Search and filter batches.
- Record a demo intake/batch with material title, source or sorting notes and quantity/reference.

Backend fields to confirm later:
- Facility, supplier/collector and originating collection/job.
- Weighbridge gross, tare and net weights, unit, scale reference and timestamp.
- Material category, grade, contamination/rejection and inspection notes.
- Batch ID, process run, input/output/loss quantities and stock movements.
- Storage location, dispatch order, buyer and proof of delivery.

## 4. Recycling marketplace

Purpose: connect material suppliers with recyclers, manufacturers and other buyers.

Prototype screens and actions:
- View example material lots, buyer requests and order pipeline.
- Search and filter listings.
- Create a demo listing/request with title, material/grade/location notes and quantity/reference.

Backend fields to confirm later:
- Seller/buyer organisation verification and contact permissions.
- Material category, grade, available quantity, unit, location and photos/specification.
- Asking price, currency, minimum lot size, validity and collection/delivery terms.
- Offers, counteroffers, reservation, purchase order, fulfilment and dispute state.
- Invoice and payment references (never store raw payment credentials).

## 5. Superadmin workspace

Purpose: oversee organisations, accounts, service activity and platform integrity.

Prototype screens and actions:
- View sample organisation registrations, verification queue and operational alerts.
- Search and filter organisation records.
- Create a local demo organisation/review record.

Backend fields to confirm later:
- Organisation profile, registration documents, service categories and operating areas.
- Verification decision, reviewer, timestamps and reason.
- User memberships, role grants, access scopes and account status.
- Immutable audit events, abuse reports, support cases and incident handling.

## 6. County and partner workspace

Purpose: provide appropriately scoped service coverage, programme and impact reporting.

Prototype screens and actions:
- View illustrative coverage areas, community programmes and reporting tasks.
- Search and filter activity.
- Create a local draft programme/report record.

Backend fields to confirm later:
- Partner organisation, county/sub-county/ward and permitted geographic scope.
- Programme, target group, activity period, funding/source and indicators.
- Collection coverage, service levels, material recovery and diversion metrics.
- Calculation method, source records, reporting period and approval status.

## Shared interaction rules

- Demo records are visibly labelled and do not persist after a page refresh.
- No role switch is authentication. Production access must be enforced by the backend.
- UI status labels are illustrative until API state machines are agreed.
- No GPS, M-Pesa, email, SMS, WhatsApp, live notifications or file uploads are connected.
- Quantities must carry units; weights from field teams and facilities must remain separately auditable.
- Organisations can participate independently, while HOTT Ventures can also run its own operational organisation.
- Backend implementation starts only after the user approves the frontend and these data requirements.
