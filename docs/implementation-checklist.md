# EcoBygg implementation and design review checklist

Status legend: **Done** = implemented and verified locally; **Partial** = available with an unconnected service or limited verification; **Not reviewed** = no usable Figma context was available in the MCP session.

## Product workflow

- [x] Dashboard and project list load stored API data.
- [x] Create and edit projects; delete project after browser confirmation.
- [x] Project details and material entry create/edit/delete workflows.
- [x] Backend validates positive quantity and reuse condition; factor/unit compatibility gates CO₂e.
- [x] SQLite persistence and related Organization, Project, MaterialEntry, EmissionFactor tables.
- [x] Reuse and waste, climate overview, materials overview, settings, and reports routes.
- [x] Report preview draws saved project data and browser print can save it as PDF.
- [x] Swedish UI, Swedish number/date formatting, responsive layouts, visible labels and loading/error/empty states.
- [x] Login, signup and reset routes are honest prototypes; no credentials are saved and no messages are claimed sent.
- [x] Unit tests cover calculation, missing reuse condition, unit mismatch, missing project and SQLite restart persistence.
- [x] Emission factor CRUD with source, reference, version and explicit unverified status; edits recalculate linked records and deletion clears stale calculations.
- [x] Material filtering by search, type, category, project and calculation availability; sorting and CSV export.
- [x] Project detail tabs show scoped materials, reuse/waste, climate rows and report links.
- [x] Project date/status/search filters and list/grid views; climate coverage, project comparisons and missing-data rows.
- [x] Dashboard category/type charts and data-derived completion reminders.
- [x] Marketing page feature/workflow/audience/FAQ sections and responsive navigation entry points.
- [ ] Authentication, email delivery, tenant isolation, automatic EPD ingestion and server-side PDF remain unconnected services, not falsely simulated.
- [ ] Figma MCP Starter limit prevented pixel comparison for the uninspected frames listed below.

## Figma context

- [x] Design context and screenshots inspected: dashboard `268:303`, project grid `268:368`, project details `268:433`, materials `268:498`, add material `268:563`, reuse/waste `268:628`, climate `268:693`.
- [x] Metadata inspected: projects list `268:5064`, reports `268:758`, settings `268:823`, login/signup/reset `268:888`–`268:890`.
- [ ] Full visual context remains unavailable for reports, settings, account flows, responsive/mobile and modal/menu states. The Figma MCP Starter tool-call limit was reached during this session. These views were implemented from the supplied product brief and available metadata; a pixel-level comparison is pending access to those frames.
- [x] Marketing landing frame `268:2018` was implemented from the user-provided `Startsida.png` reference, including responsive layout and all visible sections.
- [ ] Mobile frames `268:1610`, `1665`, `1700`, `1739`, `1782`, `1812`, `1838`, `1862`, `1886`, remaining marketing frames `268:2019`–`2031`, and state/menu frames `2448` onward were not inspected due to that limit.
