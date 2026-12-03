# HOTT Ventures Waste System

A digital circular-economy platform connecting waste generators, collection teams, recovery facilities, recyclers, buyers and institutional partners.

## Frontend-first development

The first implementation milestone is the public-facing responsive website and frontend experience. The backend will follow after the user experience, page structure and workflows have been reviewed.

### Current frontend stack
- React 18 + TypeScript
- Vite
- Tailwind CSS 3
- lucide-react
- Google Fonts: DM Sans and Manrope

### Run locally
```bash
npm install
npm run dev
```

Build and type-check:
```bash
npm run typecheck
npm run build
```

## Frontend scope

- Cinematic HOTT Ventures hero with magnetic headline letters and reduced-motion support.
- Responsive navigation and mobile menu.
- Platform overview for customers, collectors, facilities, marketplace, finance and partners.
- Collection-to-recovery workflow.
- Organic value-chain introduction for compost, BSF and azolla.
- Six role-based workspace previews: customer, collector, facility ERP, recycling marketplace, superadmin, and county/partner.
- Search and status filters for each workspace's sample records.
- Local demo forms that add sample pickup, job, intake, listing, organisation and reporting records to the current browser session.
- Automated GitHub Actions type-check and production-build validation.

The current frontend uses illustrative data. Demo records reset on refresh. Authentication, live collection tracking, maps, payments, marketplace transactions, notifications and backend APIs are not connected.

## Product documentation
- [Product specification](docs/PRODUCT_SPEC.md)
- [System architecture](docs/ARCHITECTURE.md)
- [Development roadmap](docs/ROADMAP.md)
- [Frontend workflow specification](docs/FRONTEND_WORKFLOWS.md)

## Repository
HOTT Ventures — Waste System. The product is designed for HOTT Ventures' own waste operations and for approved independent collectors, waste companies, recyclers and buyers to participate through organisation-based accounts and permissions.
