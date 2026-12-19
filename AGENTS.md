# AGENTS.md — EcoBygg

> **Purpose:** This file is the primary product, UX, architecture and implementation brief for coding agents working on EcoBygg. Read it before changing the repository. Follow the existing repository conventions where they do not conflict with the requirements below. If the repository already contains working code, inspect it first and extend it carefully rather than replacing it wholesale.

---

## 1. Product overview

### 1.1 What is EcoBygg?

EcoBygg is a Swedish B2B SaaS concept for small and medium-sized construction companies. It helps teams collect and organize information about construction projects, materials, material reuse, construction waste and estimated environmental impact.

The product should make day-to-day project documentation easier. A user should be able to create a project, record material entries, document reuse or waste, see which entries have usable environmental factors, and review a clear project overview.

**Product positioning:**

> **EcoBygg — Build smarter. Waste less.**
>
> Manage materials, reuse and environmental documentation across every construction project.

The product is initially designed for the Swedish market. The UI language must be Swedish. Code identifiers, database names, API routes and technical documentation should use clear English naming.

### 1.2 Primary target users

Design and implement the first version for:

- Small and medium-sized Swedish construction companies.
- Project managers (`Projektledare`).
- Site managers (`Platschefer`).
- Environmental and quality coordinators (`Miljö- och kvalitetsansvariga`).
- Construction and renovation teams who need to register materials and waste.

The primary buyer is likely a company owner or manager. The everyday user is likely a project manager or site manager. Optimize the product for quick, understandable work rather than complex enterprise administration.

### 1.3 Core problem

Construction project information can be scattered across spreadsheets, documents, photographs, messages and separate systems. This makes it difficult to understand what materials were used, what was reused, what became waste, and what environmental information is available for a project.

EcoBygg provides one structured workspace for this information and helps users prepare project summaries for customers and project owners.

### 1.4 Product value

EcoBygg should help users:

1. Organize construction projects in one place.
2. Register materials and quantities.
3. Document reused materials and their condition.
4. Record construction waste and its destination.
5. Calculate estimated CO₂e only when a valid and compatible emission factor is available.
6. Identify missing or incomplete environmental data.
7. Prepare clear project summaries and reports.

Do not claim that EcoBygg automatically guarantees legal compliance, produces certified climate declarations, or replaces professional LCA tools. This MVP is a project-documentation and estimation tool.

---

## 2. Product scope

### 2.1 MVP — must be implemented

The first working version must prioritize one complete end-to-end workflow:

1. Open the dashboard.
2. View the list of construction projects.
3. Create a project.
4. Open project details.
5. Register a material, reuse item or waste entry.
6. Validate the input in the backend.
7. Calculate estimated CO₂e if a valid compatible emission factor exists.
8. Persist the record in SQLite.
9. Display the new record and updated project statistics.

The following core areas must exist:

- Dashboard.
- Projects list.
- Project details.
- Materials / entries.
- Add and edit material entry form.
- Reuse & Waste overview.
- Climate Impact overview.
- Reports overview or report summary screen.

### 2.2 Next-step functionality

Implement only after the main workflow is stable:

- Search and filtering.
- Sortable tables.
- Project activity history.
- Data coverage indicators.
- Report preview and CSV export.
- More detailed project charts.
- Image attachment UI and upload, if time permits.

### 2.3 Explicitly out of scope for the TE4 MVP

Do not let these features delay the core implementation:

- Real subscription billing or payment processing.
- Marketplace for buying and selling used building materials.
- Full multi-tenant account registration and authentication.
- Enterprise SSO.
- Complex role and permission management.
- BIM integrations.
- Automatic EPD harvesting or third-party integrations.
- Certified LCA or official climate declarations.
- AI-generated environmental advice.
- Logistics, transport booking or waste contractor integrations.

The code structure may leave room for future expansion, but do not build nonessential infrastructure now.

---

## 3. Non-negotiable project and course constraints

This project is also an individual TE4 full-stack assignment. Preserve the following technical requirements:

- Frontend: **Next.js, React and TypeScript**.
- API: **ASP.NET Core** using HTTP and JSON.
- Backend: **C# and .NET**.
- Database: **SQLite with Entity Framework Core**.
- Design: Figma-compatible component and layout system.
- Modelling: UML class diagram and sequence diagram should correspond to the implementation.
- Version control: Git and GitHub-friendly project structure.

The assignment expects:

- At least three reusable frontend components.
- Responsive design.
- Form labels.
- Loading, empty and error states.
- Create, read, update and delete operations.
- Clear HTTP response codes.
- C# classes and a meaningful interface.
- Backend validation and at least one testable business rule.
- At least two related database tables with primary and foreign keys.
- LINQ for filtering or sorting.
- SQL queries that the student can explain.
- Tests for valid data, invalid data, missing records and persistent storage.
- README, test notes and individual reflection.

**Important:** Do not replace the required ASP.NET Core/C# backend with Next.js API routes, Node.js, Express, Firebase or another backend. Next.js is the frontend application. ASP.NET Core is the API and business-logic backend.

If the repository is already initialized, inspect its versions and scripts before changing package or project configuration. Prefer the versions already installed and supported by the environment. Do not upgrade dependencies without a clear reason.

---

## 4. Language, localization and content

### 4.1 User interface language

All visible application copy must be in **Swedish**.

Use correct, natural Swedish construction and sustainability terminology. Examples:

| English concept | Swedish UI wording |
|---|---|
| Dashboard | Översikt |
| Projects | Projekt |
| Create Project | Skapa projekt |
| Project Details | Projektdetaljer |
| Materials | Material |
| Add Material | Lägg till material |
| Reuse & Waste | Återbruk och avfall |
| Climate Impact | Klimatpåverkan |
| Reports | Rapporter |
| Estimated emissions | Uppskattade utsläpp |
| Material entries | Materialposter |
| Emission factor | Utsläppsfaktor |
| Waste destination | Avfallsmottagare / Avfallsdestination |
| In progress | Pågående |
| Completed | Avslutat |
| Planned | Planerat |
| Good condition | Bra skick |
| Needs repair | Behöver repareras |
| Unusable | Ej användbart |

Use consistent terminology throughout the product. Avoid mixing Swedish, Polish and English in visible UI text. English may be used for code, API names and developer comments.

### 4.2 Date, number and currency formats

- Use Swedish locale formatting (`sv-SE`) for dates and numbers.
- Use SEK only where prices are later introduced; pricing is not part of the MVP.
- Use decimal values correctly and avoid confusing decimal separators.
- Show CO₂e with a clear unit, e.g. `kg CO₂e` or `ton CO₂e`.
- Never show a bare number without its unit when it represents quantity or emissions.

### 4.3 Copywriting principles

- Use concise, professional Swedish.
- Prefer clear action labels: `Skapa projekt`, `Spara material`, `Avbryt`, `Ta bort`.
- Explain errors in language a construction professional can understand.
- Do not use exaggerated sustainability claims or greenwashing language.

---

## 5. Visual design direction

### 5.1 Overall style

Create a premium Scandinavian B2B SaaS interface inspired by contemporary Nordic architecture, natural construction materials and professional enterprise software.

The visual experience should feel:

- Professional and trustworthy.
- Calm, structured and minimal.
- Environmentally aware without looking like a generic green-themed eco website.
- Suitable for long work sessions with tables, forms and data.
- Premium enough to plausibly become a paid business product.

The authenticated application should use a **warm light workspace with a deep forest-green sidebar**. Do not make the entire dashboard dark.

Avoid:

- Neon green.
- Excessive gradients.
- Excessive glassmorphism.
- Large decorative leaf illustrations in every section.
- Oversized rounded cards.
- Heavy shadows.
- Random colorful charts.
- Excessive animation or movement.
- Unnecessary decorative UI that reduces information density.

### 5.2 Color tokens

Use these colors consistently. Define them as CSS variables/design tokens rather than scattering hex values throughout components.

| Token | HEX | Purpose |
|---|---|---|
| `--color-forest` | `#183D32` | Sidebar and brand surfaces |
| `--color-forest-deep` | `#102C25` | Dark brand sections |
| `--color-primary` | `#347A59` | Primary actions |
| `--color-primary-hover` | `#286748` | Primary hover |
| `--color-accent` | `#71A982` | Muted green accent |
| `--color-soft-green` | `#E5F0E8` | Selected and subtle green surfaces |
| `--color-mint` | `#F2F7F2` | Environmental information backgrounds |
| `--color-app-bg` | `#F5F6F2` | Main workspace background |
| `--color-surface` | `#FFFFFF` | Cards, panels, dialogs |
| `--color-surface-secondary` | `#F9FAF7` | Secondary surfaces |
| `--color-border` | `#E6E9E3` | Default borders |
| `--color-border-strong` | `#D5DBD2` | Stronger borders |
| `--color-text` | `#202923` | Primary text |
| `--color-text-secondary` | `#737D75` | Secondary text |
| `--color-text-muted` | `#A1AAA2` | Muted text |
| `--color-success` | `#34845A` | Success |
| `--color-success-bg` | `#E8F3EB` | Success surface |
| `--color-warning` | `#B98235` | Warning |
| `--color-warning-bg` | `#FBF2E3` | Warning surface |
| `--color-error` | `#C4544F` | Error |
| `--color-error-bg` | `#FBECEB` | Error surface |
| `--color-info` | `#477B9B` | Informational state |
| `--color-info-bg` | `#EAF1F6` | Informational surface |

Use status color plus text/icon. Never communicate status by color alone.

### 5.3 Typography

Primary font: **Inter**. If the project already uses Geist, it is an acceptable alternative; do not add multiple font families unnecessarily.

Suggested scale:

| Element | Size | Weight |
|---|---:|---:|
| Page title | 30–32 px | 600 |
| Section title | 21–24 px | 600 |
| Card title | 15–17 px | 600 |
| Body | 14–15 px | 400 |
| Secondary text | 13 px | 400 |
| Table content | 13–14 px | 400 |
| Small label | 11–12 px | 500 |
| Large metric | 30–36 px | 600 |

Use tabular numerals for quantities, CO₂e metrics, dates and other numerical values where supported.

### 5.4 Spacing and layout

Use an 8 px spacing system:

- 4 px: extra small.
- 8 px: small.
- 16 px: medium.
- 24 px: large.
- 32 px: extra large.
- 40–48 px: section spacing.
- 64 px: large page separation.

Desktop baseline: 1440 × 1024 px.

- Sidebar: 248 px wide.
- Topbar: 72 px high.
- Main content padding: 32 px.
- Card radius: 14 px.
- Standard card padding: 20 px.
- Button height: 44 px.
- Input height: 46 px.
- Grid gap: 16–24 px.
- Main content max width: approximately 1440 px.

Use CSS Grid and Flexbox. Avoid absolute positioning for the main page structure.

### 5.5 Borders, radius and shadows

- Default card radius: 14 px.
- Inputs/buttons: 8–10 px radius.
- Dialog radius: 16 px.
- Small badges: 6–8 px radius or pill where appropriate.
- Default card shadow: `0 2px 8px rgba(25, 45, 33, 0.035)`.
- Hover card shadow: `0 8px 24px rgba(25, 45, 33, 0.075)`.
- Modal shadow: `0 18px 60px rgba(20, 35, 27, 0.16)`.

Prefer whitespace and subtle borders over heavy outlines.

### 5.6 Background effects

The authenticated workspace background is `#F5F6F2`.

Use optional subtle architectural grid lines or a very low-opacity geometric pattern only in limited areas such as the login screen or welcome panel. Keep opacity extremely low (approximately 2–4%). Do not put a decorative pattern behind dense tables or forms.

Use a subtle radial green light only on a marketing/login hero if that screen is implemented. Dashboard components should remain mostly flat and readable.

### 5.7 Imagery

Use restrained, high-quality photography only for a marketing or login surface:

- Scandinavian architecture.
- Contemporary timber construction.
- Renovation and building materials.
- Reclaimed materials.
- Calm construction-site imagery.

Do not use stock photos inside every dashboard card. The authenticated application is data-focused.

### 5.8 Iconography

Use a consistent Lucide icon set (or the icon library already installed in the repository). Use 16–20 px icons for controls and 20–22 px for major navigation items.

Suggested icons:

- Dashboard: `LayoutDashboard`.
- Projects: `FolderKanban`.
- Materials: `Package`.
- Reuse & Waste: `Recycle`.
- Climate Impact: `Leaf`.
- Reports: `FileText`.
- Settings: `Settings`.
- Help: `CircleHelp`.
- Search: `Search`.
- Notifications: `Bell`.
- Add: `Plus`.
- More actions: `MoreHorizontal`.
- Edit: `Pencil`.
- Delete: `Trash2`.
- Close: `X`.

Do not mix icon families or use emoji as UI icons.

---

## 6. Application shell and navigation

### 6.1 Overall layout

Build a consistent authenticated application shell with:

1. Left sidebar navigation.
2. Top navigation bar.
3. Main content region.
4. Contextual dropdowns, dialogs, toasts and drawers.

The sidebar and topbar should remain consistent across all application pages.

### 6.2 Sidebar

Desktop width: 248 px. Full viewport height. Deep forest-green background `#183D32`.

Structure:

**Top brand area**

- EcoBygg geometric logo mark.
- Wordmark `EcoBygg`.
- Optional small workspace/company label.

**Navigation groups**

- `Översikt` → Dashboard.
- `Projekt` → Projects.
- `Material` → Materials.
- `Återbruk och avfall` → Reuse & Waste.
- `Klimatpåverkan` → Climate Impact.
- `Rapporter` → Reports.

**Bottom area**

- Settings entry.
- Help entry.
- User avatar.
- User display name and role.
- Account dropdown.

Sidebar states:

- Default: transparent background, white text at reduced opacity.
- Hover: background `#244A3D`, text/icon brighter.
- Active: background `#2B5745`, white text, stronger font weight and a 3 px light-green indicator on the left.
- Focus: visible keyboard focus ring.

Optional collapsed desktop mode: 76 px wide, icons only, tooltips on hover. Do not prioritize this over core functionality.

### 6.3 Topbar

Height: 72 px. White background. Subtle bottom border.

Left:

- Breadcrumb.
- Current page title or current project context.

Right:

- Search control.
- Notifications.
- Help.
- Avatar and account menu.

Search placeholder: `Sök projekt, material...`.

Account menu items:

- `Min profil`.
- `Företagsinställningar`.
- `Abonnemang` (visual placeholder only in MVP; no billing integration).
- `Logga ut` (visual placeholder only if authentication is not implemented).

Notifications open a compact dropdown panel showing a few example events. Clearly identify all seeded/sample notifications as demo content.

### 6.4 Navigation behavior

- Use Next.js App Router routes.
- Highlight the active sidebar item based on the current route.
- Breadcrumbs should reflect the current page and project where applicable.
- Dropdowns must align directly below their trigger and close on outside click, Escape or selection.
- Avoid dropdowns opening over the middle of their trigger/input.
- Navigation should work with mouse, keyboard and touch.

Suggested route structure:

```text
/                         redirect to /dashboard or show a minimal landing page
/dashboard                Dashboard
/projects                 Projects list
/projects/new             Create project (page or dialog route)
/projects/[id]            Project overview
/projects/[id]/materials  Project materials
/materials                Global material entries
/reuse-waste              Reuse & Waste
/climate-impact           Climate Impact
/reports                  Reports
/settings                 Settings placeholder
```

Use route patterns consistent with the repository. Do not create duplicate routes for the same concept.

---

## 7. Page specifications

### 7.1 Dashboard (`/dashboard`)

This is the first screen after entering the application. It must communicate immediate value and be visually polished.

**Header**

- Swedish greeting: `God morgon, [förnamn]` or neutral `Välkommen tillbaka`.
- Subtitle: `Här är en översikt över era byggprojekt.`
- Primary action on the right: `+ Skapa projekt`.
- Optional current date or workspace indicator.

**Metric cards**

Show four cards in one row on desktop, adapting responsively:

1. `Aktiva projekt`.
2. `Materialposter`.
3. `Återbrukat material`.
4. `Uppskattade utsläpp`.

Each card contains:

- Small label.
- Large numerical value.
- Unit where relevant.
- Small icon in a soft tinted container.
- Optional supporting description.
- No fabricated percentage comparison unless backed by actual data.

If demo values are used, label the workspace or data as demo. Never present invented metrics as real company performance.

**Charts**

Two panels below the metrics:

- `Materialöversikt`: quantity by material category.
- `Materialfördelning`: distribution of entry types or material categories.

Use an understated palette based on forest green, sage and neutral gray. Tooltips must show labels, values and units. Include an accessible text/table summary where practical.

Only chart real API data or clearly labelled demo data. Do not invent trends or claim reductions that the app cannot calculate.

**Recent projects**

A table showing:

- Project name.
- Location.
- Status.
- Number of material entries.
- Last updated.
- Actions.

Rows should have subtle hover backgrounds. Clicking a row or project name opens project details. Keep row action buttons accessible and avoid accidental navigation when clicking an action menu.

**Environmental checklist panel**

Show data-quality reminders, such as:

- Projects missing material records.
- Waste records missing a destination.
- Material entries without a usable emission factor.

These must be derived from stored data. Do not generate fake warnings.

### 7.2 Projects (`/projects`)

Page title: `Projekt`.
Subtitle: `Hantera och följ upp era byggprojekt.`
Primary action: `+ Skapa projekt`.

Toolbar:

- Search: `Sök projekt...`.
- Status filter: `Alla`, `Planerat`, `Pågående`, `Avslutat`.
- Optional date filter.
- Grid/list toggle if both views are implemented.
- Clear filters action when filters are active.

Grid view project cards include:

- Project name.
- Location.
- Status badge.
- Start date.
- Material entry count.
- Optional compact progress/data-completeness indicator, only if calculated honestly.
- More-actions menu.

List view columns:

- Projekt.
- Plats.
- Status.
- Materialposter.
- Startdatum.
- Senast uppdaterad.
- Åtgärder.

**Create Project dialog/form**

Title: `Skapa nytt projekt`.
Description: `Lägg till grundläggande information om byggprojektet.`

Fields:

- `Projektnamn` (required).
- `Beskrivning` (optional).
- `Plats` (required or reasonably validated).
- `Startdatum` (required).
- `Status` (default `Planerat`).

Buttons: `Avbryt`, `Skapa projekt`.

Dialog width approximately 560 px, white surface, 16 px radius, soft shadow and a dimmed background overlay. Use a subtle fade and short upward motion. If a page route is more practical for the repository, use a full page instead; do not implement both unnecessarily.

### 7.3 Project details (`/projects/[id]`)

Header includes:

- Project name.
- Location.
- Status badge.
- Start date.
- `Redigera projekt` action.
- More actions menu.

Use project-level tabs:

- `Översikt`.
- `Material`.
- `Återbruk och avfall`.
- `Klimatpåverkan`.
- `Rapporter`.

Active tab: forest-green text with a 2 px underline. Inactive tabs use muted text. Keep tab behavior consistent and keyboard accessible.

Overview content:

- Material entries.
- Reused quantity.
- Recorded waste quantity.
- Estimated CO₂e, if calculable.
- Material category chart.
- Environmental data coverage.
- Recent activity if activity data is available.

Do not show a fake progress percentage. If a data completeness metric is implemented, define the numerator and denominator and label it clearly.

### 7.4 Materials (`/materials` and project materials tab)

Page title: `Material`.
Subtitle: `Följ material som registrerats i era byggprojekt.`
Primary action: `+ Lägg till material`.

Table columns:

- Material.
- Kategori.
- Typ.
- Mängd.
- Enhet.
- Uppskattad CO₂e.
- Datum.
- Åtgärder.

Entry type badges:

- `Material` — neutral.
- `Återbruk` — green.
- `Avfall` — orange.

Category examples:

- Betong.
- Trä.
- Stål.
- Isolering.
- Glas.
- Plast.
- Övrigt.

Toolbar filters:

- Search material/project.
- Entry type.
- Category.
- Date.
- Calculation available/missing.

Sorting options:

- Newest.
- Oldest.
- Largest quantity.
- Highest estimated emissions.

Each row's actions menu includes:

- `Visa detaljer`.
- `Redigera`.
- `Ta bort`.

Delete requires confirmation. Do not make a row action trigger the row navigation.

### 7.5 Add/Edit Material Entry form

This is one of the most important screens and must be optimized for quick data entry.

Page/dialog title: `Lägg till material` or `Redigera material`.
Subtitle: `Registrera material, återbruk eller byggavfall i projektet.`

Desktop layout suggestion:

- Main form: approximately 8 columns.
- Environmental information panel: approximately 4 columns.
- On mobile, stack the panel below the form.

Fields:

1. `Materialnamn` — required text.
2. `Kategori` — required select.
3. `Typ av registrering` — segmented control: `Material`, `Återbruk`, `Avfall`.
4. `Mängd` — required positive decimal.
5. `Enhet` — required select.
6. `Skick` — required for `Återbruk`; options `Bra skick`, `Behöver repareras`, `Ej användbart`.
7. `Avfallsdestination` — relevant for `Avfall`; use a suitable destination selection such as `Återvinning`, `Energiåtervinning`, `Deponi`, `Annat`, `Ej angivet`.
8. `Utsläppsfaktor` — optional factor selection, with source and unit clearly visible.

Example units may include `kg`, `ton`, `m³`, `m²` and `st`, but an emission factor is valid only for the exact compatible unit unless a real, explicitly defined conversion is implemented.

Conditional fields:

- Show material condition only when entry type is `Återbruk`.
- Show waste destination when entry type is `Avfall`.
- Show emission factor details only when selected.

Right-side panel title: `Miljöinformation`.

Show:

- Selected material.
- Quantity and unit.
- Selected factor.
- Source/source version.
- Estimated CO₂e or clear missing-data status.

Possible messages:

- `Uppskattad klimatpåverkan`.
- `Beräkning saknas – ingen giltig utsläppsfaktor har valts.`
- `Enheten matchar inte utsläppsfaktorns enhet.`

Footer:

- `Avbryt`.
- `Spara material`.

Keep form values after validation errors. Disable repeated submissions while saving. Show an inline error for the relevant field and a summary for server-side errors when appropriate.

### 7.6 Reuse & Waste (`/reuse-waste`)

Page title: `Återbruk och avfall`.
Subtitle: `Följ upp återbrukat material och byggavfall i era projekt.`

Overview cards:

- `Registrerat återbruk`.
- `Registrerat avfall`.
- `Antal återbruksposter`.
- `Antal avfallsposter`.

Separate sections/tabs:

**Återbruk** table:

- Material.
- Mängd.
- Skick.
- Projekt.
- Datum.

**Avfall** table:

- Material.
- Mängd.
- Destination.
- Projekt.
- Datum.

Do not treat a record labelled as reuse as proof that the material was actually reused or that a specific CO₂ saving was achieved. It is a documented reuse record until further evidence/workflow exists.

Empty state:

- Title: `Inga materialposter ännu`.
- Description: `Börja med att registrera material eller dokumentera avfall från projektet.`
- Action: `Lägg till material`.

### 7.7 Climate Impact (`/climate-impact`)

Page title: `Klimatpåverkan`.
Subtitle: `Få en överblick över uppskattad klimatpåverkan från era projekt.`

Main metric:

- `Uppskattade CO₂e-utsläpp`.
- Value with unit.
- Supporting text explaining that the calculation is based only on entries with valid compatible factors.

Charts:

- Estimated emissions by project or category.
- Optional trend over time only when timestamps and sufficient data exist.

Comparison table:

- Material.
- Mängd.
- Utsläppsfaktor.
- Uppskattad CO₂e.
- Källa.

Data quality panel:

- Quantity covered by a valid emission factor.
- Quantity without a factor.
- Number of entries with source information.

Clearly define any percentage coverage calculation. Do not label data coverage as accuracy.

Disclaimer in Swedish:

`CO₂e-värden är uppskattningar baserade på valda utsläppsfaktorer och registrerade materialuppgifter. Resultaten är inte en certifierad klimatdeklaration eller en fullständig LCA.`

### 7.8 Reports (`/reports`)

Page title: `Rapporter`.
Subtitle: `Sammanställ och exportera dokumentation från era byggprojekt.`

Report cards:

1. `Materialöversikt`.
2. `Återbruks- och avfallsrapport`.
3. `Klimatsammanställning`.

Each card contains:

- Report title.
- Short description.
- Icon.
- Available project scope.
- `Skapa rapport` action.

For the MVP, a simple report preview or CSV export is acceptable. If PDF generation is not already available, do not let it block the core project/material workflow.

A report should include:

- EcoBygg branding.
- Company/project name.
- Project location and dates.
- Material and waste data.
- Estimated CO₂e and calculation coverage.
- Data source references.
- Generation date.
- Method and limitations note.

Never call a generated report a certified climate declaration.

### 7.9 Settings (`/settings`)

A simple placeholder page is enough for the MVP. It may show company details and basic product information. Do not implement real billing, user management or authentication unless explicitly requested later.

---

## 8. Shared components and interaction rules

Build reusable components rather than duplicating markup and styles.

Suggested component inventory:

```text
components/
  app-shell/
    app-sidebar
    app-topbar
    breadcrumbs
    mobile-navigation
  ui/
    button
    icon-button
    input
    textarea
    select
    segmented-control
    status-badge
    stat-card
    project-card
    data-table
    empty-state
    error-state
    loading-skeleton
    modal
    confirmation-dialog
    dropdown-menu
    tooltip
    toast
    page-header
  dashboard/
    dashboard-stats
    material-overview-chart
    material-distribution-chart
    recent-projects
    environmental-checklist
  projects/
    project-form
    project-status-badge
    project-list
  materials/
    material-entry-form
    material-entry-table
    material-entry-type-badge
    emission-factor-panel
  reports/
    report-card
```

The names may be adapted to the existing repository, but components should have single clear responsibilities.

### 8.1 Buttons

**Primary button**

- Background `#347A59`.
- White text.
- Height 44 px.
- Horizontal padding 18–20 px.
- Radius 9 px.
- Hover background `#286748` with slightly stronger shadow.
- Pressed: subtle darkening or 1 px downward movement.
- Focus: visible 2 px accessible focus ring.
- Disabled: muted background, reduced contrast and no hover motion.

**Secondary button**

- White background.
- 1 px neutral border.
- Dark forest text.
- Hover background `#F6F8F4` and slightly stronger border.

**Ghost button**

- Transparent background.
- Used for cancel, close and low-priority actions.
- Hover uses a subtle neutral surface.

**Destructive button**

- Muted red background `#C4544F`.
- Use only for destructive confirmation actions.

**Icon button**

- 36–40 px visual size.
- Icon 16–18 px.
- Subtle rounded background on hover.
- Always provide an accessible label/title.

### 8.2 Cards

Default card:

- White background.
- 1 px border `#E6E9E3`.
- 14 px radius.
- 20 px padding.
- Very subtle shadow or none.

Hoverable card:

- Border slightly darker.
- Slight shadow increase.
- Approximately 180 ms transition.
- No aggressive scaling.

### 8.3 Inputs

- Labels must always be visible above inputs; do not rely on placeholders as labels.
- Standard height 46 px.
- White background.
- Neutral border.
- Hover: slightly darker border.
- Focus: green border and visible soft focus ring.
- Error: red border and clear message below.
- Disabled: muted background and non-interactive cursor.
- Include units inside or beside numeric inputs where it improves clarity.

### 8.4 Dropdowns

- White background.
- Subtle border.
- 10 px radius.
- Soft shadow.
- Item height approximately 40 px.
- Hover background `#F3F6F1`.
- Open directly below the trigger with approximately 6 px gap.
- Never appear over the middle of an input or trigger.
- Close on selection, outside click and Escape.
- Ensure menu placement handles viewport edges.

### 8.5 Modals and confirmation dialogs

- White background.
- 16 px radius.
- Soft, substantial shadow.
- Overlay approximately 35–40% dark opacity.
- Short fade plus slight upward transition, around 200 ms.
- Trap focus while open, close with Escape where appropriate, and return focus to the trigger.
- Avoid clipping dropdowns inside dialogs.

### 8.6 Toast notifications

Show small notifications in a consistent top-right position.

Examples:

- `Projektet har skapats.`
- `Materialet har sparats.`
- `Materialposten har tagits bort.`
- `Det gick inte att spara. Försök igen.`

Include icon, text and optional close action. Auto-dismiss after a few seconds, but keep important error messages visible long enough to read.

### 8.7 Motion

Use restrained motion only:

- Hover transitions: 150–200 ms.
- Page content transition: subtle fade and 4–6 px vertical movement, approximately 180 ms.
- Modal: approximately 200 ms.
- Chart entrance: subtle and only on initial load.
- Loading skeleton: low-contrast shimmer.

Respect `prefers-reduced-motion`. Avoid parallax, endless decorative animation, large spring motion and repeated count-up animation on every rerender.

---

## 9. Data model

Use EF Core entities with explicit primary keys, foreign keys, navigation properties and sensible precision/configuration for decimal values.

### 9.1 Organization

Suggested fields:

- `Id` — integer primary key.
- `Name` — required string.
- `OrganizationNumber` — optional string for the MVP unless validation requirements are explicitly implemented.
- `CreatedAt` — date/time.

Relationship:

- One Organization has many Projects.

### 9.2 Project

Suggested fields:

- `Id` — integer primary key.
- `OrganizationId` — required foreign key.
- `Name` — required string.
- `Description` — optional string.
- `Location` — required string.
- `StartDate` — date/time.
- `Status` — enum or constrained value: `Planned`, `InProgress`, `Completed`.
- `CreatedAt` — date/time.
- `UpdatedAt` — date/time.

Relationship:

- One Project belongs to one Organization.
- One Project has many MaterialEntries.

### 9.3 MaterialEntry

Suggested fields:

- `Id` — integer primary key.
- `ProjectId` — required foreign key.
- `EmissionFactorId` — nullable foreign key.
- `MaterialName` — required string.
- `Category` — required string or enum.
- `EntryType` — enum: `Material`, `Reuse`, `Waste`.
- `Quantity` — decimal, required and greater than zero.
- `Unit` — required string or enum.
- `Condition` — nullable enum: `Good`, `NeedsRepair`, `Unusable`.
- `WasteDestination` — nullable string or enum.
- `EstimatedCO2e` — nullable decimal.
- `CreatedAt` — date/time.
- `UpdatedAt` — date/time.

Rules:

- `Condition` is required for `Reuse` records.
- `WasteDestination` should be supplied for `Waste` when the chosen workflow requires it; if not supplied, represent it explicitly as unknown/not specified rather than inventing a destination.
- `EstimatedCO2e` is null when no valid factor exists.

### 9.4 EmissionFactor

Suggested fields:

- `Id` — integer primary key.
- `MaterialName` — required string.
- `Unit` — required string.
- `KgCO2ePerUnit` — decimal, greater than or equal to zero.
- `Source` — required string.
- `SourceReference` — optional URL or identifier.
- `SourceVersion` — optional string.
- `IsDemoData` — boolean, useful if seeded example factors are used.
- `CreatedAt` — date/time.

Relationship:

- One EmissionFactor can be referenced by many MaterialEntries.
- A MaterialEntry may have zero or one EmissionFactor.

### 9.5 Relationship summary

```text
Organization 1 -------- * Project
Project      1 -------- * MaterialEntry
EmissionFactor 1 ------ * MaterialEntry (optional on MaterialEntry)
```

Do not duplicate organization name or project information in every material entry. Use foreign keys and navigation properties.

### 9.6 Database constraints

- Required fields must be non-nullable where appropriate.
- Set decimal precision explicitly in EF Core.
- Configure delete behavior deliberately. Avoid accidental cascade deletion of valuable project data unless the UI explicitly warns and the database relationship is designed for it.
- Add indexes for common filters such as `ProjectId`, `EntryType`, and foreign keys.
- Use migrations or the repository's established EF Core database initialization approach.
- Verify persistence after restarting the backend.

---

## 10. Backend architecture

Use a clean, understandable separation of concerns suitable for a TE4 student project.

Suggested structure:

```text
backend/
  EcoBygg.Api/
    Controllers/
      ProjectsController.cs
      MaterialEntriesController.cs
    Contracts/
      Projects/
      MaterialEntries/
    Program.cs
  EcoBygg.Application/
    Interfaces/
      IProjectRepository.cs
      IMaterialEntryRepository.cs
      IEmissionFactorRepository.cs
    Services/
      ProjectService.cs
      MaterialEntryService.cs
    DTOs/
    Validators/
  EcoBygg.Domain/
    Entities/
    Enums/
  EcoBygg.Infrastructure/
    Data/
      AppDbContext.cs
      Configurations/
    Repositories/
```

This is a suggested structure, not a reason to introduce unnecessary projects if the assignment repository is intentionally smaller. At minimum, keep controllers, services, entities and data access logically separate.

### 10.1 Controllers

Controllers should:

- Accept HTTP requests.
- Validate request shape/model state.
- Call application services.
- Return the correct HTTP status and DTO.
- Avoid putting business rules or direct EF query logic in controller methods.

### 10.2 Services

Services should:

- Coordinate business operations.
- Apply business rules.
- Validate project relationships.
- Retrieve emission factors when needed.
- Calculate CO₂e when valid.
- Return understandable results/errors.

### 10.3 Repositories and interfaces

Create meaningful repository interfaces, for example:

- `IProjectRepository`.
- `IMaterialEntryRepository`.
- `IEmissionFactorRepository`.

Repository implementations should use EF Core and SQLite.

Do not create interfaces that simply mirror every class without purpose. The student must be able to explain why the interface exists and how it improves separation and testability.

### 10.4 LINQ and SQL

Use LINQ for meaningful filtering/sorting, for example:

- Filter material entries by project.
- Filter by entry type.
- Sort projects by latest update.
- Group or summarize entries by category.

Include at least one meaningful SQL query that can be explained in the README or reflection. Do not use raw SQL merely to satisfy a checkbox if the query is not understood. Parameterize SQL; never concatenate untrusted user input into SQL.

---

## 11. API contract

Use REST-style endpoints with JSON request/response bodies. Exact route naming can follow the repository, but keep routes consistent.

### 11.1 Projects

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/projects` | List projects |
| GET | `/api/projects/{id}` | Get one project |
| POST | `/api/projects` | Create project |
| PUT | `/api/projects/{id}` | Update project |
| DELETE | `/api/projects/{id}` | Delete project |

### 11.2 Material entries

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/projects/{projectId}/entries` | List entries for project |
| GET | `/api/entries/{id}` | Get one entry |
| POST | `/api/projects/{projectId}/entries` | Create entry |
| PUT | `/api/entries/{id}` | Update entry |
| DELETE | `/api/entries/{id}` | Delete entry |

### 11.3 Emission factors

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/emission-factors` | List available factors |
| GET | `/api/emission-factors/{id}` | Get one factor |

Do not implement create/update/delete emission-factor management in the user-facing MVP unless there is a clear need. Factors should be controlled/seeded data, not freely invented by every user.

### 11.4 Suggested HTTP responses

- `200 OK` — successful GET/PUT.
- `201 Created` — successful POST, with location/resource information where practical.
- `204 No Content` — successful DELETE.
- `400 Bad Request` — invalid input or business validation error.
- `404 Not Found` — project, entry or factor not found.
- `409 Conflict` — relationship/state conflict if relevant.
- `500 Internal Server Error` — unexpected server-side error, without leaking internal stack traces to the client.

Use a consistent error response shape, for example:

```json
{
  "type": "validation_error",
  "message": "Mängden måste vara större än noll.",
  "fieldErrors": {
    "quantity": "Mängden måste vara större än noll."
  }
}
```

Do not expose exception details, connection strings or internal infrastructure information in production-style responses.

---

## 12. Business rules and calculations

### 12.1 Quantity validation

- Quantity must be greater than zero.
- Reject zero and negative quantities.
- Reject invalid decimal formats.
- Apply reasonable precision limits.

### 12.2 Project validation

- A material entry cannot be created for a project that does not exist.
- A material entry must reference the correct project.
- Do not silently move an entry to another project during update.

### 12.3 Reuse validation

- If `EntryType == Reuse`, `Condition` is required.
- `Good`, `NeedsRepair` and `Unusable` must remain distinct values.
- A record marked as reuse is a record of intended/documented reuse; do not claim that the material has actually been installed or that emissions were avoided unless this has been specifically recorded and supported.

### 12.4 Waste validation

- Waste entries should capture a destination when available.
- If destination is unknown, represent that state honestly (e.g. `Ej angivet`).
- Never infer the waste destination from material category.

### 12.5 CO₂e calculation

Core formula:

```text
EstimatedCO2e = Quantity × KgCO2ePerUnit
```

Only calculate if:

1. An emission factor exists.
2. The factor has a valid non-negative value.
3. The material quantity is positive.
4. The material unit exactly matches the factor unit, unless an explicit tested conversion exists.
5. The factor's source metadata is available enough to describe its provenance.

If these conditions are not met:

- Save the material entry if the rest of its data is valid.
- Set `EstimatedCO2e` to null.
- Return/display a missing-factor or incompatible-unit status.
- Do not substitute a made-up default factor.

Use decimal arithmetic in C# for quantity and factor calculations. Apply consistent rounding only for display or at a clearly defined storage precision. Keep the source factor precision in the database.

### 12.6 Data provenance and demo data

Every emission factor should include a source label and, where available, source reference and version.

If the app includes sample/demo emission factors or sample dashboard metrics:

- Mark them as demo/sample data in code or the database.
- Display a clear demo indicator where users could mistake them for real company results.
- Do not describe them as official Boverket or EPD data unless they were actually imported and verified from that source.
- Do not invent source URLs, EPD identifiers or official factors.

### 12.7 Aggregate metrics

Dashboard totals must be derived from records returned by the backend.

Examples:

- Active projects = count of projects whose status is `InProgress`.
- Reuse quantity = sum of quantities for `Reuse` records, grouped only where unit conversion is valid.
- Waste quantity = sum of quantities for `Waste` records, grouped only where unit conversion is valid.
- Estimated emissions = sum of non-null `EstimatedCO2e` values using a consistent unit.
- Data coverage = a clearly defined proportion of entries or quantity with valid factors. State which denominator is used; do not call it calculation accuracy.

Do not add quantities with different units. Do not aggregate kg, tonnes, m² and m³ into one total without a legitimate conversion.

---

## 13. Frontend architecture and API integration

### 13.1 Frontend responsibilities

- Render pages and reusable components.
- Manage local interaction state.
- Validate obvious user input for a good experience.
- Call the ASP.NET Core API.
- Display loading, empty, success and error states.
- Format Swedish dates and numbers.

The backend remains the authority for validation and calculations. Frontend validation improves usability but must never replace backend validation.

### 13.2 API client

Create a small centralized API client/module, for example:

```text
src/lib/api/
  client.ts
  projects.ts
  materialEntries.ts
  emissionFactors.ts
```

Do not scatter raw `fetch()` calls across every page. Centralize:

- API base URL configuration.
- JSON serialization/deserialization.
- Error handling.
- Response typing.

Use environment variables for API base URL, e.g. `NEXT_PUBLIC_API_BASE_URL`. Never hardcode machine-specific localhost addresses throughout the codebase.

### 13.3 TypeScript types

Create frontend types/interfaces that match API DTOs. Avoid using `any`.

Use explicit nullable fields for optional emission factors and calculations.

### 13.4 Data fetching

Use the data-fetching strategy already established in the repository. Keep data loading predictable and handle errors. If a library such as TanStack Query is already installed, use it consistently; do not introduce another data-fetching library without need.

### 13.5 UI state

Forms must:

- Keep typed values.
- Show validation messages.
- Prevent repeated submissions.
- Preserve values after server-side validation errors.
- Show success feedback only after a successful API response.

Do not show success before the backend confirms the save.

---

## 14. Charts and data visualization

Use the charting package already present in the project if available. If a new library is necessary, choose one small, maintainable option and explain why.

Chart design:

- Muted forest and sage green palette.
- Neutral gray axes and grid lines.
- Clear titles and units.
- Tooltips with formatted values.
- Readable legends.
- No unnecessary gradients or 3D effects.
- Provide empty states when no data exists.

Possible visualizations:

- Material quantities by category.
- Entry distribution: Material / Reuse / Waste.
- Estimated emissions by project or material category.

Only render charts from actual API response data or explicitly labelled demo fixtures.

If there is no data, show a helpful empty state rather than a blank chart or fabricated values.

---

## 15. Responsive behavior

The interface must be responsive and usable on desktop, tablet and mobile.

### 15.1 Desktop

Target: 1440 × 1024.

- 248 px sidebar.
- 72 px topbar.
- Four metric cards in one row when width permits.
- Full tables with all relevant columns.
- Two-column charts where suitable.

### 15.2 Tablet

Approx. 768–1024 px.

- Collapsible/icon-only sidebar or drawer.
- Metric cards in two columns.
- Charts stack when there is insufficient width.
- Tables may scroll horizontally or hide lower-priority columns with an accessible details view.

### 15.3 Mobile

Baseline: 390 × 844.

- Sidebar becomes a navigation drawer.
- Compact topbar with menu, brand and notifications.
- 16 px page padding.
- Single-column forms.
- Metric cards in two columns only if readable; otherwise one column.
- Charts stacked vertically.
- Convert wide tables into compact cards or allow intentional horizontal scrolling with clear affordance.
- Touch targets approximately 44 × 44 px or larger.
- Primary form action may use a sticky bottom action area, provided it does not obscure content or keyboard input.

Do not simply shrink the desktop UI. Reconsider layout and interaction for touch use.

---

## 16. Accessibility and usability

Implement basic accessibility from the beginning:

- Semantic HTML (`main`, `nav`, `header`, `section`, `form`, `label`, `button`).
- Every input has a visible label.
- Keyboard-accessible navigation and controls.
- Visible focus indicators.
- Sufficient contrast.
- Correct heading hierarchy.
- Accessible names for icon-only buttons.
- Dialog focus management.
- Escape handling for dialogs/dropdowns where appropriate.
- Do not communicate status through color only.
- Respect reduced-motion preference.
- Ensure forms can be used without a mouse.

Do not use clickable `div` elements when a real button or link is appropriate.

---

## 17. Security and production-readiness boundaries

The TE4 MVP may use a single seeded demo organization and does not need real authentication unless explicitly requested. However:

- Keep `OrganizationId` relationships in the data model.
- Avoid designing endpoints that would make future organization scoping impossible.
- Do not expose database entities directly if DTOs are straightforward to use.
- Validate all IDs and relationships on the server.
- Do not trust a `ProjectId` or `OrganizationId` supplied by the client without checking it.
- Use parameterized queries.
- Keep secrets out of source control.
- Do not expose stack traces in API responses.
- Configure CORS only for the intended frontend origin in a production setup; permissive CORS may be used locally only when necessary and should be documented.

Before the product is commercially released, it will require proper authentication, organization-level tenant isolation, authorization, secure file storage, backups, audit logging, privacy documentation and appropriate GDPR processes. Do not imply these production controls are complete in the school MVP.

---

## 18. Loading, empty, error and success states

Every data-driven page must implement all relevant states.

### Loading

- Use skeleton cards/table rows.
- Keep layout dimensions stable to avoid large layout shifts.
- Avoid a blank page while fetching.

### Empty

Example projects empty state:

- Title: `Inga projekt ännu`.
- Description: `Skapa ert första projekt för att börja samla material- och miljöinformation.`
- Button: `Skapa projekt`.

Example materials empty state:

- Title: `Inga materialposter ännu`.
- Description: `Registrera det första materialet i projektet.`
- Button: `Lägg till material`.

### Error

Example:

- Title: `Det gick inte att hämta informationen`.
- Description: `Kontrollera anslutningen och försök igen.`
- Button: `Försök igen`.

Do not display raw exception text to users.

### Success

Examples:

- `Projektet har skapats.`
- `Materialet har sparats.`
- `Ändringarna har sparats.`
- `Materialposten har tagits bort.`

Only show success after a successful backend response.

---

## 19. Demo and seed data

A small, coherent demo workspace can make the application easier to present.

Suggested demo organization:

- Company name: `Nordbygg Demo AB` (fictional).

Suggested demo projects:

- `Kontorsrenovering – Stockholm`.
- `Ombyggnad av bostad – Uppsala`.
- `Renovering av butikslokal – Märsta`.

Mark the workspace and any sample metrics/factors as demo data.

If emission factors are seeded, use clearly labelled illustrative factors only unless actual verified source data is imported. Do not claim sample values are official or representative of the Swedish market.

Make it easy to reset demo data for a presentation.

---

## 20. Testing requirements

Add tests at a level appropriate to the existing repository and assignment. At minimum, cover the backend business rules.

### 20.1 Project tests

- Create a valid project.
- Reject missing required project name.
- Retrieve an existing project.
- Return not found for a missing project.
- Update a project.
- Delete a project according to configured relationship behavior.

### 20.2 Material entry tests

- Create a valid material entry.
- Reject quantity equal to zero.
- Reject negative quantity.
- Reject an entry for a missing project.
- Require condition for `Reuse`.
- Allow a valid entry without an emission factor while leaving CO₂e null.
- Calculate CO₂e for a valid factor with a matching unit.
- Reject or omit calculation when units do not match.
- Update and delete an entry.

### 20.3 Persistence test

- Save data to SQLite.
- Restart/recreate the DbContext or application scope.
- Read the record and verify it remains persisted.

### 20.4 Frontend checks

- Forms show field labels and validation errors.
- Loading state appears while a request is pending.
- Empty state appears when the API returns an empty collection.
- API errors are visible and understandable.
- Buttons do not submit repeatedly while saving.
- A successful create updates the visible list.

Do not claim tests pass unless they have actually been run.

---

## 21. Figma and design handoff structure

Keep the Figma file organized as follows:

```text
00 — Cover
01 — Foundations
02 — Components
03 — Desktop Application
04 — Mobile Application
05 — Prototype
06 — Marketing Website (optional)
```

### Foundations

- Color styles/tokens.
- Typography styles.
- Spacing scale.
- Radius.
- Shadows.
- Icon style.

### Components

Create reusable components with variants:

**Buttons**

- Primary.
- Secondary.
- Ghost.
- Destructive.
- Icon.

**Inputs**

- Default.
- Focus.
- Error.
- Disabled.

**Cards**

- Stat.
- Project.
- Environmental.
- Information.

**Badges**

- Success.
- Warning.
- Error.
- Neutral.

**Navigation**

- Sidebar.
- Sidebar item.
- Topbar.
- Breadcrumb.

**Overlays**

- Create Project dialog.
- Add Material dialog/page.
- Delete confirmation.
- Dropdown.
- Toast.

### Desktop screens

- Dashboard.
- Projects.
- Project Details.
- Materials.
- Add Material.
- Reuse & Waste.
- Climate Impact.
- Reports.

### Mobile screens

Prioritize:

- Dashboard.
- Project list.
- Project details.
- Add Material.

Use Auto Layout for reusable components, cards, forms, tables and navigation. Use component variants for interaction states rather than duplicating every state manually.

---

## 22. Suggested project structure

Adapt to the actual repository. Do not force a monorepo restructure if one already exists and is working.

One reasonable structure is:

```text
EcoBygg/
  AGENTS.md
  README.md
  frontend/
    app/
      dashboard/
      projects/
      materials/
      reuse-waste/
      climate-impact/
      reports/
      settings/
    components/
      app-shell/
      ui/
      dashboard/
      projects/
      materials/
      reports/
    lib/
      api/
      utils/
    types/
    public/
  backend/
    EcoBygg.Api/
    EcoBygg.Application/
    EcoBygg.Domain/
    EcoBygg.Infrastructure/
  docs/
    user-flow.md
    uml-class-diagram.md
    uml-sequence-diagram.md
    test-plan.md
```

If the repository uses a different layout, preserve it and update the README to explain it.

---

## 23. Implementation plan for the coding agent

Work in small, verifiable steps. Do not generate the entire application in one unreviewed change.

### Phase 0 — inspect before editing

1. Inspect the repository structure.
2. Read existing README and package/project configuration.
3. Identify existing frontend/backend code and current run commands.
4. Check installed framework/library versions.
5. Identify existing design tokens/components that should be preserved.
6. Report the implementation plan briefly before major changes if the environment supports interactive progress.

Do not delete existing user work or overwrite files without inspecting them.

### Phase 1 — foundation

1. Ensure frontend and backend projects run.
2. Configure the frontend API base URL.
3. Configure ASP.NET Core and SQLite.
4. Add EF Core entities and relationships.
5. Add migrations/database creation.
6. Add a small demo organization and project seed if needed.
7. Verify backend startup and database persistence.

### Phase 2 — core backend workflow

1. Implement Project CRUD.
2. Implement MaterialEntry CRUD.
3. Implement emission-factor lookup.
4. Implement quantity and reuse validation.
5. Implement unit-compatible CO₂e calculation.
6. Implement LINQ filtering/sorting.
7. Add an explainable SQL query where appropriate.
8. Test valid, invalid and missing-record cases.

### Phase 3 — frontend design system and shell

1. Define color, typography, spacing and radius tokens.
2. Create app shell, sidebar and topbar.
3. Create reusable buttons, inputs, badges, cards, tables, dialogs and toasts.
4. Ensure focus, hover, active, disabled and error states.
5. Verify desktop and mobile responsiveness.

### Phase 4 — core screens

Build in this order:

1. Dashboard.
2. Projects list and create project.
3. Project details.
4. Materials list.
5. Add/edit material form.
6. Reuse & Waste.
7. Climate Impact.
8. Reports.

Use live API data for the core workflow. Do not leave the core functionality as hardcoded frontend mock data.

### Phase 5 — integration and quality

1. Connect all forms and tables to the API.
2. Test full create/read/update/delete flows.
3. Verify correct API errors appear in the UI.
4. Verify SQLite persistence after backend restart.
5. Check calculations and unit handling.
6. Check responsive layouts.
7. Run lint, type checks, backend build and tests.
8. Update README with exact setup and run commands.
9. Document any incomplete functionality honestly.

### Phase 6 — polish

Only after the core workflow is reliable:

- Add chart transitions.
- Add project activity panel if supported by actual stored data.
- Improve empty states.
- Add report preview/export.
- Refine mobile interaction.

---

## 24. Definition of done

The MVP is considered complete only when all relevant items below are true:

### Product

- A user can view the dashboard.
- A user can list projects.
- A user can create a project.
- A user can open project details.
- A user can list material entries for a project.
- A user can create a material, reuse or waste entry.
- A user can edit an entry.
- A user can delete an entry with confirmation.
- Reuse requires a condition.
- Quantity must be greater than zero.
- CO₂e is calculated only with a valid compatible factor.
- Missing or incompatible factors are communicated honestly.
- Dashboard totals are calculated from real API data or marked demo data.

### Technical

- Next.js/React/TypeScript frontend runs.
- ASP.NET Core/C# API runs.
- SQLite and EF Core persist data.
- At least two related tables exist; the proposed MVP uses four.
- CRUD endpoints return appropriate HTTP statuses.
- Backend services contain business validation.
- A meaningful repository interface is used.
- LINQ filtering/sorting is implemented.
- A SQL query is included and explainable.
- Tests cover valid, invalid and missing records.
- Persistence after restart is verified.

### UX

- Swedish UI copy is consistent.
- Desktop layout is polished.
- Mobile layout is usable.
- Buttons, inputs, dropdowns and dialogs have interaction states.
- Loading, empty, error and success states exist.
- Forms have labels and accessible errors.
- Keyboard focus is visible.
- No obvious overflow or broken layout at common widths.

### Documentation

- README explains the product and how to run frontend/backend.
- Database model and relationships are documented.
- API endpoints are documented.
- Test commands and test results are documented accurately.
- Any known limitations are listed.

---

## 25. Agent working rules

1. **Inspect before editing.** Do not assume the repository is empty or that its current setup matches this document.
2. **Preserve working code.** Avoid unnecessary rewrites and mass file replacement.
3. **Build the core workflow first.** A complete project-to-material-save flow is more valuable than many unfinished pages.
4. **Respect the required stack.** Next.js frontend and ASP.NET Core backend are both required.
5. **Use real API integration.** Do not leave core screens connected only to hardcoded mock arrays.
6. **Do not fabricate environmental data.** Missing factors must remain missing; demo factors must be labelled.
7. **Keep the UI Swedish.** Use English only for code identifiers and technical documentation.
8. **Keep the design consistent.** Reuse tokens and components rather than introducing new styles for every page.
9. **Do not over-engineer.** Implement only what is necessary for the current phase.
10. **Explain meaningful decisions.** The student must be able to explain the code, database, API and business rules to a teacher.
11. **Run verification.** Run the available build, lint, type-check and test commands after meaningful changes.
12. **Be honest about status.** Never say a feature, build or test works unless it has actually been implemented and verified.
13. **Update documentation.** If routes, models, endpoints or run commands change, update the README and diagrams.
14. **Keep diagrams aligned with code.** UML names and relationships must match the actual implementation.
15. **No premature billing/auth.** Subscription billing and production authentication are future commercial features, not MVP blockers.

---

## 26. First task for the agent

Start by inspecting the current repository and summarizing:

1. Existing frontend and backend structure.
2. Existing framework and dependency versions.
3. What already works.
4. What is missing relative to this specification.
5. The smallest safe implementation sequence.

Then implement **Phase 1 and the core backend workflow from Phase 2**, unless the repository already has those parts. Do not start by building decorative pages on top of a non-functional data layer.

The first demonstrable end-to-end milestone is:

> Create a project → save it to SQLite → fetch it through ASP.NET Core API → display it in Next.js → register a material → validate and calculate if possible → save it → display the saved material and updated project overview.

That flow is the foundation of EcoBygg.
