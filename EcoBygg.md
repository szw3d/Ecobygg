# ECOBYGG
## Complete UI/UX Design Specification – Figma

**Product:** EcoBygg  
**Category:** Sustainable Construction Management SaaS  
**Primary market:** Sweden  
**Interface language:** Swedish  
**Design direction:** Premium Scandinavian / Modern Enterprise / Sustainable Architecture  
**Primary platform:** Desktop Web Application  
**Secondary platforms:** Tablet and Mobile

---

# 1. DESIGN VISION

## 1.1 Overall visual direction

EcoBygg ska ha en modern, professionell och genomtänkt design med inspiration från skandinavisk arkitektur, hållbara material och moderna SaaS-plattformar.

The interface should communicate three things:

1. **Professionalism** – the product must look like established business software.
2. **Sustainability** – natural colors, material-inspired details and environmentally conscious visual language.
3. **Clarity** – complex construction and environmental information must be easy to understand.

The design should feel premium, minimalistic and functional.

Avoid making the entire interface dark green or excessively colorful. Green should be used as an accent and as a visual connection to sustainability, not as the dominant color on every component.

The application should have a warm, light main workspace with a deep forest-green navigation system.

The visual inspiration should come from modern Scandinavian architecture, high-quality construction materials, editorial layouts and professional enterprise software.

## 1.2 Design principles

- Clean layouts with generous spacing.
- Clear visual hierarchy.
- Consistent components and interactions.
- Subtle shadows instead of heavy borders.
- Natural and muted colors.
- Carefully designed data visualization.
- Small animations that improve usability.
- Responsive layouts for different screen sizes.

Avoid:
- Excessive glassmorphism.
- Neon green accents.
- Large gradients on every card.
- Excessive rounded corners.
- Oversized headings inside dashboards.
- Too many decorative icons.
- Unnecessary animations that slow down the interface.

---

# 2. COLOR SYSTEM

The entire application should use a carefully defined color system.

## 2.1 Primary colors

| Token | HEX | Usage |
|---|---|---|
| Forest Green | #183D32 | Sidebar and brand elements |
| Deep Forest | #102C25 | Dark background sections |
| Primary Green | #347A59 | Primary actions |
| Accent Green | #71A982 | Secondary highlights |
| Soft Green | #E5F0E8 | Selected states and subtle backgrounds |
| Light Mint | #F2F7F2 | Environmental information |

## 2.2 Neutral colors

| Token | HEX | Usage |
|---|---|---|
| App Background | #F5F6F2 | Main application background |
| Surface | #FFFFFF | Cards and panels |
| Surface Secondary | #F9FAF7 | Secondary cards |
| Border | #E6E9E3 | Borders and separators |
| Border Strong | #D5DBD2 | Input borders |
| Text Primary | #202923 | Main text |
| Text Secondary | #737D75 | Secondary text |
| Text Muted | #A1AAA2 | Disabled and low-priority text |

## 2.3 Status colors

| Status | Color | Background |
|---|---|---|
| Success | #34845A | #E8F3EB |
| Warning | #B98235 | #FBF2E3 |
| Error | #C4544F | #FBECEB |
| Information | #477B9B | #EAF1F6 |
| Neutral | #737D75 | #EEF0EC |

Use these colors consistently throughout the application.

Examples:

- Green: completed projects, verified data and successful actions.
- Orange: incomplete documentation, warnings and pending tasks.
- Red: validation errors and critical problems.
- Blue: informational messages and neutral system notifications.

Do not use colors as the only way to communicate status. Always include a label or icon.

---

# 3. TYPOGRAPHY

Use **Inter** as the primary font family.

It is suitable for modern enterprise applications and remains readable in tables, forms and dashboards.

Alternative: Geist Sans.

## 3.1 Typography scale

| Element | Size | Weight |
|---|---:|---|
| Main page title | 30–32 px | 600 |
| Section title | 21–24 px | 600 |
| Card title | 15–17 px | 600 |
| Body text | 14–15 px | 400 |
| Secondary text | 13 px | 400 |
| Table content | 13–14 px | 400 |
| Small labels | 11–12 px | 500 |
| Large statistics | 30–36 px | 600 |

Use consistent line heights.

Page titles should have enough breathing room and should never feel cramped against other elements.

Use tabular numbers for statistics, dates, financial values and environmental calculations. This makes changing numbers visually stable.

## 3.2 Headings

All major headings should use dark primary text.

Avoid decorative typography in the application itself.

The marketing homepage can have slightly more editorial typography, but the dashboard must prioritize readability.

---

# 4. BACKGROUND AND VISUAL EFFECTS

## 4.1 Main application background

The application background should use:

`#F5F6F2`

It should be slightly warm instead of pure white.

This gives the interface a softer Scandinavian character.

Use white surfaces for cards and content panels.

## 4.2 Subtle background pattern

Add an extremely subtle background pattern to selected sections.

Possible pattern:

- Thin architectural grid lines.
- Very low-opacity geometric lines.
- Subtle organic curves inspired by natural materials.
- Small decorative dots with low opacity.

The pattern should have approximately 2–4% visual opacity.

It must never interfere with reading text or viewing charts.

Use it mainly in:
- Login screen.
- Marketing hero.
- Welcome section on the dashboard.

Do not use it everywhere.

## 4.3 Radial lighting

The marketing homepage can have a subtle radial gradient.

Example:

- Deep forest green at the bottom.
- Slightly lighter green toward the center.
- Very soft green light behind the main heading.

The effect should look like natural light rather than a typical artificial SaaS gradient.

Inside the dashboard, use gradients only for selected promotional or informational sections.

## 4.4 Shadows

Use very subtle shadows.

Default card shadow:

`0 2px 8px rgba(25, 45, 33, 0.035)`

Hover shadow:

`0 8px 24px rgba(25, 45, 33, 0.075)`

Modal shadow:

`0 18px 60px rgba(20, 35, 27, 0.16)`

Avoid strong shadows around all elements.

## 4.5 Borders and surfaces

Cards should use:

- White background.
- 1 px subtle border.
- 12–16 px border radius.
- Small soft shadow when appropriate.

Most elements should be separated by spacing rather than strong borders.

---

# 5. BRAND IDENTITY AND LOGO

## 5.1 Logo

The EcoBygg logo should be minimalistic and recognizable.

Create an abstract symbol combining:

- A simplified building structure.
- A subtle leaf shape.
- Geometric lines representing construction.

Avoid using a literal tree inside a house symbol.

The symbol should feel modern and professional.

Primary logo:

- Forest green icon.
- Dark text.
- White or light background.

Dark version:

- White icon.
- White text.
- Transparent or forest-green background.

## 5.2 Logo placement

The logo should appear:

- In the sidebar.
- On the login screen.
- On the marketing homepage.
- In exported PDF reports.

The application logo should not be unnecessarily large.

Recommended sidebar logo size: approximately 30–34 px in height.

## 5.3 Brand tagline

**Build smarter. Waste less.**

Supporting description:

"Manage materials, reuse and environmental documentation across every construction project."

---

# 6. APPLICATION STRUCTURE

The application should use a consistent dashboard layout.

## 6.1 Main application layout

Desktop target: 1440 × 1024 px.

The application consists of:

1. Left sidebar navigation.
2. Top navigation bar.
3. Main content area.
4. Optional contextual panels and drawers.

### Sidebar

Width: 248 px.

Background: `#183D32`.

The sidebar should occupy the full viewport height.

It should have a clear brand section at the top, navigation in the middle and company/account information at the bottom.

Sidebar structure:

**Brand**
- EcoBygg logo.
- Company name.
- Small workspace indicator.

**Overview**
- Dashboard.
- Projects.

**Project Management**
- Materials.
- Reuse & Waste.

**Environmental**
- Climate Impact.
- Reports.

**Workspace**
- Settings.
- Help & Support.

At the bottom:
- User avatar.
- User name.
- User role.
- Small dropdown arrow.

### Sidebar interaction

Default navigation item:
- Transparent background.
- White text at approximately 80% opacity.
- Icon with muted green-white tone.

Hover:
- Background becomes `#244A3D`.
- Text turns white.
- Icon becomes brighter.
- Transition approximately 160 ms.

Active:
- Background `#2B5745`.
- White text.
- A thin 3 px light-green vertical indicator on the left.
- Slightly stronger font weight.

The active state should be immediately recognizable.

Icons should be Lucide icons, consistent in size and stroke width.

Recommended navigation icons:
- Dashboard: LayoutDashboard.
- Projects: FolderKanban.
- Materials: Package.
- Reuse & Waste: Recycle.
- Climate Impact: Leaf.
- Reports: FileText.
- Settings: Settings.
- Help: CircleHelp.

### Top navigation

Height: 72 px.

Background: white.

Bottom border: subtle neutral border.

Left side:
- Breadcrumb navigation.
- Current page name.

Right side:
- Search.
- Notification bell.
- Help icon.
- User avatar and account dropdown.

Search should look like a compact search field.

Placeholder:

"Search projects, materials..."

The account dropdown should include:

- My Profile.
- Company Settings.
- Billing.
- Sign Out.

Notifications should open a dropdown panel with recent system events.

---

# 7. GLOBAL SPACING AND GRID SYSTEM

Use an 8 px spacing system.

| Token | Value |
|---|---:|
| XS | 4 px |
| SM | 8 px |
| MD | 16 px |
| LG | 24 px |
| XL | 32 px |
| 2XL | 40 px |
| 3XL | 48 px |
| 4XL | 64 px |

Main content padding:
- Desktop: 32 px.
- Tablet: 24 px.
- Mobile: 16 px.

Maximum content width:
- Approximately 1440 px.

Desktop layout should use a 12-column grid.

Gutters:
- 24 px between major columns.
- 16 px between smaller components.

Cards should align to the same grid.

Keep consistent horizontal alignment between page titles, statistics, tables and section headings.

---

# 8. BUTTON DESIGN SYSTEM

Buttons are among the most important components.

Create reusable variants in Figma.

## 8.1 Primary button

Background: `#347A59`.

Text: white.

Height: 44 px.

Horizontal padding: 18–20 px.

Radius: 9 px.

Example:

"+ Create Project"

Hover:
- Background changes to `#286748`.
- Slight increase in shadow.
- Text stays white.

Pressed:
- Background darkens slightly.
- Button moves down by approximately 1 px.

Disabled:
- Background becomes muted green-gray.
- Text becomes lower contrast.
- Cursor indicates disabled state.

Focus:
- Visible focus ring.
- Two-pixel light-green outline with a small offset.

## 8.2 Secondary button

White background.

Border: `#DCE2DA`.

Text: dark forest.

Example:

"Export Report"

Hover:
- Background `#F6F8F4`.
- Border slightly darker.
- Smooth transition.

## 8.3 Ghost button

Transparent background.

No visible border.

Used for:
- Cancel.
- Close.
- Secondary actions.

Hover:
- Light neutral background.
- Text becomes slightly darker.

## 8.4 Destructive button

Use muted red.

Background: `#C4544F`.

Use only for important destructive actions.

Delete actions should always require confirmation when data loss is involved.

## 8.5 Icon buttons

Size: 36–40 px.

Use consistent icon size of 16–18 px.

Examples:
- Edit.
- Delete.
- More options.
- Notifications.
- Close.

On hover, show a subtle circular or rounded-square background.

## 8.6 Button loading state

When an action is being processed:

- Disable additional clicks.
- Display a small spinner.
- Keep the button dimensions unchanged.
- Optionally change the text to "Saving...".

This prevents layout shifts.

---

# 9. CARDS AND CONTAINERS

Cards should be simple, clean and functional.

Default:
- White background.
- 1 px border.
- 14 px radius.
- 20 px internal padding.

Hoverable cards:
- Transition over 180 ms.
- Border becomes slightly darker.
- Very subtle shadow increase.
- No large movement or scaling.

## 9.1 Statistic cards

These are the main cards on the dashboard.

Each card includes:

- Small title.
- Large numerical value.
- Optional change indicator.
- Supporting description.
- Small icon in the upper corner.

Example:

**Active Projects**

12

"+2 this month"

Icon: FolderKanban.

Suggested cards:

1. Active Projects.
2. Registered Materials.
3. Reused Materials.
4. Estimated CO₂e.

Each card should have identical dimensions.

Recommended desktop layout:

Four cards in one row.

Gap: 16 px.

## 9.2 Environmental cards

Environmental statistics should have their own visual identity.

For example:

**Material Reuse**

8.4 tonnes

"Recorded reused material"

Use a soft green icon container.

Do not use exaggerated green backgrounds or gradients.

## 9.3 Project cards

Each project card should include:

- Project name.
- Location.
- Status badge.
- Start date.
- Number of material entries.
- Small environmental summary.
- More options menu.

Example:

Office Renovation – Stockholm

Stockholm, Sweden

Status: In Progress

45 material entries

Last updated: 24 Nov 2026

The whole card can be clickable.

Hover:
- Slightly stronger border.
- Soft shadow.
- Cursor changes to pointer.

Avoid scaling the card aggressively.

---

# 10. PAGE 01 – DASHBOARD

This is the most important application screen.

It should be the first screen the user sees after logging in.

## 10.1 Page heading

At the top of the content area:

"Good morning, Anders"

Subtitle:

"Here is an overview of your construction projects."

Right side:
- "+ Create Project" primary button.

Below the heading:
- Small date indicator.
- Optional workspace selector.

Spacing:
- 32 px below top bar.
- 24 px between page heading and statistics.

## 10.2 Statistics section

Four cards:

**Active Projects**

12

**Material Entries**

246

**Reuse Recorded**

8.4 t

**Estimated Emissions**

24.8 t CO₂e

All values are fictional demonstration data.

Each card:
- 180–210 px height.
- White surface.
- Subtle border.
- Large number.
- Small icon.
- Supporting information.

## 10.3 Dashboard charts

Below the statistic cards, create two main content panels.

Left panel:

**Material Overview**

A horizontal or vertical bar chart showing registered material quantities by category.

Suggested categories:
- Concrete.
- Timber.
- Steel.
- Insulation.
- Other.

Use a restrained color palette.

Right panel:

**Material Distribution**

A donut chart showing the distribution of material entries.

Place the total number in the center.

Legend should be aligned underneath or beside the chart.

## 10.4 Recent projects

Below the charts, create a large project table.

Columns:
- Project.
- Location.
- Status.
- Materials.
- Last Updated.
- Actions.

Use compact rows and enough spacing for readability.

The table should have a clean header with a very light gray background.

Row hover:
- Very subtle background change.
- Smooth transition.
- Actions become more visible.

## 10.5 Dashboard information panel

Optionally place a smaller right-side panel called:

"Environmental Checklist"

Examples:
- 3 projects missing material information.
- 2 projects have incomplete waste documentation.
- 4 material entries have no emission factor.

This panel should help users identify what needs attention.

Use warning badges rather than large warning blocks.

---

# 11. PAGE 02 – PROJECTS

Page title:

"Projects"

Subtitle:

"Manage and monitor all your construction projects."

Top right:
"+ Create Project"

## 11.1 Search and filters

Create a control bar containing:

- Search input.
- Status dropdown.
- Date filter.
- View selector.

Search placeholder:

"Search projects..."

Filter options:
- All Projects.
- In Progress.
- Completed.
- Planned.

A clear-filter action should appear when filters are active.

## 11.2 Project display

Provide two display modes.

**Grid View**

Cards with:
- Project name.
- Location.
- Status.
- Start date.
- Material entries.
- Small progress indicator.

**List View**

A table with the same information.

The selected view should persist while navigating within the page.

## 11.3 Create Project modal

When users click "Create Project", open a modal.

Modal width: approximately 560 px.

Title:

"Create New Project"

Subtitle:

"Add basic information about your construction project."

Fields:

1. Project Name.
2. Description.
3. Location.
4. Start Date.
5. Status.

Footer:
- Cancel.
- Create Project.

Modal background:
- White.
- 16 px radius.
- Soft shadow.

Behind the modal:
- Dark overlay around 35–40% opacity.
- Background remains visible but inactive.

The modal should open with a very subtle fade and upward transition.

Form fields:
- 44–48 px height.
- Labels above inputs.
- Placeholder text in muted gray.
- Consistent spacing.

---

# 12. PAGE 03 – PROJECT DETAILS

This page is essential to the application's main workflow.

When a user selects a project, they should see a detailed overview.

Example:

**Office Renovation – Stockholm**

Stockholm, Sweden

Status: In Progress

Project information should be placed in a compact header section.

Right side actions:
- Edit Project.
- More Options.

## 12.1 Project navigation tabs

Under the heading:

- Overview.
- Materials.
- Reuse & Waste.
- Climate Impact.
- Reports.

Tabs should be horizontal.

Active tab:
- Forest-green text.
- 2 px green underline.

Inactive:
- Muted text.

Hover:
- Text becomes darker.
- No large visual movement.

## 12.2 Project overview

First row:
- Material Entries.
- Reused Materials.
- Total Waste.
- Estimated CO₂e.

Second row:
- Material distribution chart.
- Environmental summary.

Third row:
- Recent Activity.

Recent activity examples:
- New material added.
- Waste record updated.
- Project information changed.

Each activity should include:
- Small icon.
- Description.
- Date/time.

---

# 13. PAGE 04 – MATERIALS

This is one of the most important modules.

Page title:

"Materials"

Subtitle:

"Track materials registered in your construction projects."

Primary action:
"+ Add Material"

## 13.1 Material table

Columns:

- Material.
- Category.
- Type.
- Quantity.
- Unit.
- CO₂e Estimate.
- Date Added.
- Actions.

Example:

Concrete | Structural | Material | 100 | kg | 12.5 kg CO₂e | 24 Nov 2026

All example figures are fictional.

## 13.2 Material categories

Suggested categories:
- Concrete.
- Timber.
- Steel.
- Insulation.
- Glass.
- Plastic.
- Other.

The category should be displayed as a small neutral badge.

## 13.3 Entry type badges

Three main types:

Material:
- Neutral dark-gray badge.

Reuse:
- Green badge.

Waste:
- Orange badge.

Keep badges compact and consistent.

## 13.4 Search and filtering

Search by:
- Material name.
- Category.
- Project.

Filter by:
- Entry Type.
- Category.
- Date.
- CO₂e availability.

Sorting:
- Newest.
- Oldest.
- Largest quantity.
- Highest estimated emissions.

## 13.5 Row interactions

Hover:
- Light neutral background.
- Actions become visible.

Action menu:
- Edit.
- View Details.
- Delete.

Delete should show a confirmation dialog.

---

# 14. PAGE 05 – ADD MATERIAL

This form should be carefully designed because it will be used frequently.

Recommended layout:
- Main form in the left 8-column area.
- Small information panel in the right 4-column area.

## 14.1 Form heading

"Add Material"

Subtitle:

"Register a material or document its use in this project."

## 14.2 Fields

**Material Name**

Text input.

Placeholder:
"Enter material name"

**Category**

Dropdown.

Options:
- Concrete.
- Timber.
- Steel.
- Insulation.
- Glass.
- Plastic.
- Other.

**Entry Type**

Segmented control with three options:

- Material.
- Reuse.
- Waste.

Selected segment:
- Pale green background.
- Dark-green text.
- Slightly stronger border.

**Quantity**

Numeric field.

Placeholder:
"0.00"

**Unit**

Dropdown:
- kg.
- tonnes.
- m³.
- m².
- units.

The chosen unit must be compatible with the emission factor used in calculations.

**Material Condition**

Only visible when Entry Type is Reuse.

Options:
- Good.
- Needs Repair.
- Unusable.

**Waste Destination**

Only visible when Entry Type is Waste.

Options may include:
- Recycling.
- Reuse.
- Energy Recovery.
- Landfill.
- Other.
- Not Yet Specified.

The available choices should be adapted to the documentation process used by the company.

**Emission Factor**

Optional selection.

Show:
- Material name.
- Unit.
- kg CO₂e per unit.
- Data source.

If no suitable factor exists, display:

"No verified emission factor available."

Do not automatically generate fabricated environmental data.

## 14.3 Right information panel

A light-green panel called:

"Environmental Information"

Show:
- Selected material.
- Quantity.
- Selected emission factor.
- Estimated CO₂e.
- Data source.

If calculation is unavailable:

"Calculation unavailable – missing emission factor."

This panel should update as the user changes the form values.

## 14.4 Form footer

Buttons:
- Cancel.
- Save Material.

Primary button aligned to the right.

During submission:
- Disable Save Material.
- Show spinner.
- Text becomes "Saving...".

After success:
- Close form.
- Show small success notification.
- Refresh the material list.

---

# 15. PAGE 06 – REUSE & WASTE

Page title:

"Reuse & Waste"

Subtitle:

"Monitor material reuse and construction waste across your projects."

The page should be divided into two clear sections.

## 15.1 Overview cards

Four cards:

- Total Reused Materials.
- Total Recorded Waste.
- Reuse Records.
- Waste Records.

## 15.2 Reuse section

Table columns:
- Material.
- Quantity.
- Condition.
- Project.
- Date.
- Status.

Add a filter for material condition.

Green indicates material that has been successfully documented for reuse.

Do not automatically treat all registered reuse material as completed or verified reuse.

## 15.3 Waste section

Table columns:
- Material.
- Quantity.
- Destination.
- Project.
- Date.
- Status.

Add destination filters.

Use clear labels and avoid unnecessary colors.

## 15.4 Empty state

When no records exist:

Title:
"No material records yet"

Description:
"Start by registering materials or documenting waste from your construction project."

Button:
"Add Material"

---

# 16. PAGE 07 – CLIMATE IMPACT

Page title:

"Climate Impact"

Subtitle:

"Understand the estimated environmental impact of your projects."

This page should feel more analytical than the other modules.

## 16.1 Main statistic

Large card showing:

"Estimated CO₂e"

Example:
24.8 tonnes

Supporting text:
"Based on registered materials with available emission factors."

## 16.2 Emissions chart

Create a chart showing estimated emissions over time or by project.

Use:
- Forest green.
- Muted sage green.
- Soft gray.

Avoid rainbow-colored charts.

## 16.3 Material comparison

A table:

Material | Quantity | Emission Factor | Estimated CO₂e | Source

Display missing data explicitly.

## 16.4 Data quality indicator

A dedicated information card:

"Data Coverage"

Example:
78% of recorded material quantity has an available emission factor.

Explain what is included in this percentage.

The percentage must be based on actual registered data.

## 16.5 Calculation disclaimer

Display a small information section explaining:

"CO₂e values are estimates based on the selected emission factors and available material information. Results should not be interpreted as certified climate declarations."

This information is particularly important for product credibility.

---

# 17. PAGE 08 – REPORTS

Page title:

"Reports"

Subtitle:

"Generate and manage project documentation."

Create three main report cards:

1. Material Overview.
2. Reuse & Waste Report.
3. Climate Impact Summary.

Each card contains:
- Report title.
- Short description.
- Report type icon.
- Last generated date.
- Generate Report button.

## 17.1 Report generation modal

Title:

"Generate Report"

Fields:
- Select Project.
- Report Type.
- Date Range.
- Include Material Details.
- Include Reuse Data.
- Include Waste Data.
- Include Climate Estimates.

Primary button:
"Generate Report"

The PDF should follow EcoBygg's brand identity.

## 17.2 PDF report design

Use:
- White background.
- Forest-green headings.
- Clean tables.
- Compact visualizations.
- Company logo.
- Project information.
- Report generation date.
- Data source references.
- Calculation methodology and limitations.

The document should look professional enough to send to a customer or project owner.

---

# 18. MODALS, DROPDOWNS AND TOOLTIP DESIGN

All overlays must follow the same design rules.

## 18.1 Dropdown menus

White background.

Border: subtle gray.

Radius: 10 px.

Shadow: soft.

Menu items:
- Height 40 px.
- Icon 16 px.
- Text 13–14 px.

Hover:
- Background becomes `#F3F6F1`.
- Text becomes darker.

Dropdown alignment:
- Directly below the trigger.
- Small 6 px vertical spacing.
- Never overlap the input unnecessarily.

Dropdown should close when:
- User selects an option.
- User clicks outside.
- User presses Escape.

## 18.2 Tooltips

Use small tooltips for information icons and technical descriptions.

Background:
- Deep forest green.

Text:
- White.

Radius:
- 6 px.

Padding:
- 8 × 10 px.

Appear after approximately 300 ms.

## 18.3 Confirmation dialogs

For destructive actions:

Title:
"Delete Material?"

Description:
"Are you sure you want to delete this material record? This action cannot be undone."

Buttons:
- Cancel.
- Delete.

Do not use red backgrounds for the entire dialog.

Only the destructive button should use red.

---

# 19. HOVER STATES AND MICROINTERACTIONS

All interactive components must have clearly defined states.

Recommended transition:

150–200 ms.

Use:
- Ease Out for hover.
- Ease In Out for modal and navigation transitions.

## 19.1 Cards

Default:
- White surface.
- Subtle border.

Hover:
- Slightly stronger border.
- More visible shadow.

Active:
- No large movement.
- Small visual response.

## 19.2 Buttons

Default:
- Normal button background.

Hover:
- Darker color.
- Slight shadow increase.

Pressed:
- 1 px downward movement or subtle darkening.

Disabled:
- Muted color.
- No hover animation.

## 19.3 Inputs

Default:
- White background.
- Neutral border.

Hover:
- Border slightly darker.

Focus:
- Green border.
- Soft green focus ring.

Error:
- Red border.
- Error message below the input.

Success:
- Optional green validation indicator.

## 19.4 Tabs

Default:
- Muted text.

Hover:
- Darker text.

Active:
- Forest-green text.
- Thin underline.

## 19.5 Sidebar items

Default:
- Muted white text.

Hover:
- Slightly lighter background.

Active:
- Light-green indicator and stronger text.

## 19.6 Notifications

When a user saves material:

Display a small toast at the top-right corner.

Success example:

"Material successfully added."

The toast should:
- Have a small success icon.
- Include clear text.
- Disappear automatically after a few seconds.
- Allow manual closing.

---

# 20. SPECIAL EFFECTS AND ANIMATIONS

The application should feel polished, but animation must never interfere with work.

## 20.1 Page transitions

When changing pages:
- Small fade transition.
- Optional 4–6 px upward movement.
- Duration around 180 ms.

Avoid full-screen transitions.

## 20.2 Modal opening

- Background overlay fades in.
- Modal moves upward slightly.
- Modal opacity changes from 0 to 1.
- Duration approximately 200 ms.

## 20.3 Sidebar collapse

Desktop sidebar can optionally collapse from 248 px to 76 px.

Collapsed state:
- Display icons only.
- Hide text.
- Show tooltips on hover.
- Preserve active navigation indicator.

## 20.4 Chart animations

On initial page load:
- Bars grow from their starting position.
- Donut charts fill smoothly.
- Numbers count up only when appropriate.

Avoid repeating animations every time the user changes a filter.

## 20.5 Loading skeletons

While project information loads:
- Display skeleton cards.
- Use gray-green placeholder shapes.
- Use a slow, subtle shimmer.

Never leave the entire page empty while loading.

## 20.6 Reduced motion

Respect system-level reduced-motion preferences.

Users who prefer reduced motion should receive immediate transitions without decorative movement.

---

# 21. STATES: LOADING, EMPTY, ERROR AND SUCCESS

Every main view must have proper states.

## 21.1 Loading state

Example:
- Gray skeleton statistic cards.
- Placeholder table rows.
- Disabled actions while saving.

## 21.2 Empty state

Example:

"No projects found"

"Create your first project to start tracking materials and environmental information."

Button:
"Create Project"

Use a simple geometric icon, not a large decorative illustration.

## 21.3 Error state

Example:

"Something went wrong"

"Unable to load project information. Please try again."

Button:
"Retry"

Display understandable error messages.

## 21.4 Success state

Example:

"Project created successfully."

Use a small green toast notification.

## 21.5 Validation state

Example:

"Quantity must be greater than zero."

Display the error immediately below the relevant input.

Keep other form information intact.

---

# 22. LOGIN AND AUTHENTICATION SCREENS

These screens can be included in the full product design, even though authentication does not need to be implemented in the initial TE4 MVP.

## 22.1 Login page

Create a two-column composition.

Left side:
- Dark forest-green background.
- EcoBygg logo.
- Brand headline.
- Short product description.
- Atmospheric architectural photograph with subtle dark overlay.

Right side:
- Light background.
- Login form.
- Email.
- Password.
- Remember me.
- Forgot password.
- Sign In button.

Headline:

"Build smarter. Waste less."

Supporting text:

"Everything you need to manage materials, reuse and environmental documentation."

The photo should show sustainable contemporary architecture, wood, concrete or a modern construction environment.

## 22.2 Create account

Fields:
- Full Name.
- Work Email.
- Company Name.
- Password.
- Confirm Password.

Use clear labels and validation.

## 22.3 Forgot password

A simple form:
- Email.
- Send Reset Link.

The design should remain consistent with the login screen.

---

# 23. COMPANY SETTINGS

Future application section.

Settings navigation:

- Company Profile.
- Team Members.
- Notifications.
- Data Preferences.
- Subscription.

The billing section can be a future feature.

For the TE4 prototype, create only a visual placeholder if necessary.

---

# 24. RESPONSIVE DESIGN

The application must work on desktop, tablet and mobile.

## 24.1 Desktop

Target:
1440 × 1024 px.

Sidebar:
248 px.

Main content:
Remaining width.

Four statistic cards in a row.

Tables can display all columns.

## 24.2 Tablet

Target:
768–1024 px.

Sidebar:
Collapsed to icon-only mode.

Statistic cards:
Two columns.

Charts:
Two columns when enough width is available, otherwise stacked.

Tables:
Allow horizontal scrolling or simplified columns.

## 24.3 Mobile

Target:
390 × 844 px.

Sidebar becomes a mobile navigation drawer.

Top bar:
- Menu button.
- Compact logo.
- Notifications.

Main content:
- 16 px horizontal padding.
- Single-column layout.
- Statistic cards in two columns where readable.
- Charts stacked vertically.
- Cards replace wide tables when necessary.

Material entry form:
- Full-width inputs.
- One column.
- Sticky bottom action area where appropriate.

The mobile version must remain usable on a construction site.

Buttons should have touch targets of approximately 44 × 44 px or larger.

---

# 25. FIGMA COMPONENT SYSTEM

Create reusable components instead of designing every screen independently.

Recommended Figma pages:

**00 – Cover**
- Brand overview.
- Design direction.
- Project description.

**01 – Foundations**
- Colors.
- Typography.
- Spacing.
- Radius.
- Shadows.
- Icons.

**02 – Components**
- Buttons.
- Inputs.
- Dropdowns.
- Cards.
- Tables.
- Badges.
- Modals.
- Tooltips.
- Navigation.
- Notifications.

**03 – Desktop Application**
- Dashboard.
- Projects.
- Project Details.
- Materials.
- Add Material.
- Reuse & Waste.
- Climate Impact.
- Reports.

**04 – Mobile Application**
- Mobile Dashboard.
- Mobile Project List.
- Mobile Project Details.
- Mobile Add Material.

**05 – Prototype**
- Connected user flows.
- Main navigation.
- Modal interactions.
- Form states.

**06 – Marketing Website**
- Landing page.
- Features.
- Pricing.
- Contact.

For the current TE4 assignment, prioritize pages 01–05.

---

# 26. FIGMA COMPONENT NAMING

Use a clear naming system.

Examples:

Buttons:
- Button / Primary
- Button / Secondary
- Button / Ghost
- Button / Destructive
- Button / Icon

Inputs:
- Input / Default
- Input / Focus
- Input / Error
- Input / Disabled

Cards:
- Card / Stat
- Card / Project
- Card / Environmental
- Card / Information

Badges:
- Badge / Success
- Badge / Warning
- Badge / Error
- Badge / Neutral

Navigation:
- Navigation / Sidebar
- Navigation / Sidebar Item
- Navigation / Topbar
- Navigation / Breadcrumb

Modals:
- Modal / Create Project
- Modal / Add Material
- Modal / Confirm Delete

Use Auto Layout for:
- Navigation.
- Cards.
- Buttons.
- Forms.
- Tables.
- Dropdowns.
- Modal layouts.

Use component variants for hover, active, disabled and error states.

---

# 27. PROTOTYPE INTERACTIONS

Create the following connected prototype flow:

1. Login → Dashboard.
2. Dashboard → Projects.
3. Projects → Project Details.
4. Project Details → Materials.
5. Materials → Add Material.
6. Add Material → Save Material.
7. Successful save → Updated Material List.
8. Project Details → Climate Impact.
9. Project Details → Reports.

Add interactive details:

- Sidebar navigation.
- Search input.
- Dropdown opening and closing.
- Tabs.
- Modal opening and closing.
- Button hover.
- Form validation states.
- Success notifications.
- Delete confirmation.
- Sidebar collapse.

The most important prototype task is:

"Create a project, register a material and find the saved material in the project overview."

A classmate or teacher should be able to complete this task without explanations from the designer.

---

# 28. FINAL DESIGN QUALITY CHECKLIST

Before presenting the Figma project, verify:

- All pages use the same color system.
- Typography is consistent.
- Buttons have reusable variants.
- All inputs have labels.
- Hover states are defined.
- Active navigation is clearly visible.
- Dropdowns open in the correct position.
- Modals have consistent sizing and behavior.
- Tables are readable.
- Charts use consistent colors.
- Loading states exist.
- Empty states exist.
- Error states exist.
- Desktop layout is complete.
- Mobile layout is complete.
- Main prototype flow works.
- Components use Auto Layout.
- The interface does not contain unnecessary decoration.

---

# FINAL DESIGN DIRECTION

EcoBygg should feel like a serious Scandinavian construction technology company.

The main application should be calm, structured and professional.

Use warm light surfaces, deep forest-green navigation, subtle natural accents, well-organized cards, readable tables and high-quality data visualization.

The marketing website can be more atmospheric and visual, while the authenticated dashboard should remain functional and information-focused.

**The objective is to create an interface that looks like a real commercial SaaS product, not a typical school project.**