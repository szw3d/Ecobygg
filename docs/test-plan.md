# Test plan and implementation notes

## Manual API cases

- Create a project with name, location and date; verify `201 Created` and that it appears in `GET /api/projects`.
- Submit a project without its required name; verify `400 Bad Request`.
- Request a nonexistent project; verify `404 Not Found`.
- Add a positive material entry to an existing project; verify `201 Created` and persistence after an API restart.
- Submit quantity zero or less; verify `400 Bad Request`.
- Submit a reuse record without `condition`; verify `400 Bad Request`.
- Submit a record for an unknown project or factor; verify `404` for project and `400` for factor.
- Add a record without a factor; verify `estimatedCO2e` is null.
- When verified factor data has been loaded, check a matching unit calculates `quantity × kgCO2ePerUnit`; a mismatched unit must produce null.
- Verify update and delete endpoints, and project deletion confirmation behavior in the UI.

## Automated coverage

`backend/EcoBygg.Tests` contains eight service/data validation tests for culture-invariant decimal limits, a valid compatible factor calculation, missing reuse condition, factor/unit mismatch, nonexistent project, factor update recalculation, factor deletion cleanup, and SQLite persistence across context restart. An HTTP smoke flow also exercised project creation, factor create/update/delete, entry calculation and stale-value clearing against a temporary SQLite database. The UI still needs browser-level end-to-end coverage for route and dialog interactions.
