# UML class diagram

```mermaid
classDiagram
  class Organization {
    +int Id
    +string Name
    +string OrganizationNumber
    +DateTime CreatedAt
  }
  class Project {
    +int Id
    +int OrganizationId
    +string Name
    +string Description
    +string Location
    +DateTime StartDate
    +ProjectStatus Status
    +DateTime UpdatedAt
  }
  class MaterialEntry {
    +int Id
    +int ProjectId
    +int? EmissionFactorId
    +string MaterialName
    +string Category
    +EntryType EntryType
    +decimal Quantity
    +string Unit
    +MaterialCondition? Condition
    +string WasteDestination
    +decimal? EstimatedCO2e
  }
  class EmissionFactor {
    +int Id
    +string MaterialName
    +string Unit
    +decimal KgCO2ePerUnit
    +string Source
    +bool IsDemoData
  }
  Organization "1" --> "0..*" Project
  Project "1" --> "0..*" MaterialEntry
  EmissionFactor "0..1" --> "0..*" MaterialEntry
```
