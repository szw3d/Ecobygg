# Project and material sequence

```mermaid
sequenceDiagram
  actor User
  participant UI as Next.js UI
  participant API as ASP.NET Core API
  participant Service as Application service
  participant Repo as EF Core repository
  participant DB as SQLite
  User->>UI: Create project
  UI->>API: POST /api/projects
  API->>Service: Validate and create
  Service->>Repo: Add project
  Repo->>DB: INSERT Project
  DB-->>Repo: Project ID
  Repo-->>API: Project DTO
  API-->>UI: 201 Created
  User->>UI: Add material entry
  UI->>API: POST /api/projects/{id}/entries
  API->>Service: Validate quantity, type, factor
  Service->>Repo: Load project and optional factor
  Repo->>DB: SELECT Project / EmissionFactor
  DB-->>Repo: Stored records
  Service->>Service: Calculate only for matching units
  Service->>Repo: Save entry
  Repo->>DB: INSERT MaterialEntry
  DB-->>UI: 201 Created with saved entry
```
