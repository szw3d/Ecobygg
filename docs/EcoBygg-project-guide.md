# EcoBygg — przewodnik po projekcie i materiał do prezentacji

> Materiał źródłowy do prezentacji TE4 i do przekazania narzędziu AI tworzącemu plik .pptx. Opisuje aktualną implementację repozytorium. Ograniczenia i przyszły rozwój nie są funkcjami działającymi.

## 1. Projekt w skrócie

**EcoBygg — Build smarter. Waste less.** to aplikacja webowa do dokumentowania projektów budowlanych, materiałów, odnotowanego ponownego użycia i odpadów. Dla wpisu można zapisać ilość, jednostkę, kategorię i — jeśli istnieje współczynnik z pasującą jednostką — obliczyć szacunkową emisję CO₂e. Dane projektu i wpisów są trwale przechowywane w SQLite.

Produkt jest przeznaczony głównie dla małych i średnich firm budowlanych w Szwecji: kierowników projektów, kierowników budowy oraz osób odpowiedzialnych za środowisko i jakość. Interfejs jest po szwedzku, kod i API po angielsku.

**Problem:** informacje o materiałach, odzysku, odpadach i środowisku bywają rozproszone w arkuszach, dokumentach i wiadomościach. Trudno uzyskać wspólny, wiarygodny obraz projektu.

**Rozwiązanie:** jeden przepływ od utworzenia projektu, przez ewidencję materiałów, do przeglądu danych i przygotowania raportu.

**Wartość:** mniej ręcznego porządkowania dokumentacji, widoczność brakujących danych i szacunki klimatyczne oparte na jawnych źródłach. EcoBygg jest narzędziem dokumentacji i szacowania; nie gwarantuje zgodności prawnej ani nie zastępuje pełnej LCA lub certyfikowanej deklaracji klimatycznej.

## 2. Cele produktu

- Zgromadzić projekty budowlane i ich wpisy materiałowe w jednym miejscu.
- Rozróżnić zwykły materiał, odnotowane ponowne użycie oraz odpad.
- Zachować ilość, jednostkę, stan ponownie używanego materiału i przeznaczenie odpadu.
- Obliczać CO₂e tylko wtedy, gdy współczynnik ma zgodną jednostkę.
- Pokazywać źródło współczynnika i braki danych zamiast wymyślać wartości.
- Ułatwiać przegląd i eksport informacji projektowych.

## 3. Zakres aktualnej wersji

### Zaimplementowane

Panel Översikt z danymi API, wskaźnikami, wykresami, projektami i przypomnieniami wynikającymi z danych; lista projektów z wyszukiwaniem, filtrami i widokami; tworzenie, edycja i usuwanie projektów; szczegóły projektu; wpisy materiał/återbruk/avfall z CRUD; globalna lista materiałów z filtrowaniem, sortowaniem, stronicowaniem i CSV; przeglądy återbruk/avfall i klimatu; katalog współczynników i synchronizacja danych Boverket; podgląd raportu projektu, drukowanie/zapis PDF przez przeglądarkę; responsywne widoki, stany ładowania, błędu i pustych danych; testy usług i SQLite.

### Ograniczenia do uczciwego przedstawienia

- Logowanie, rejestracja i reset hasła są prototypami UI; nie ma dostawcy uwierzytelniania ani wysyłki e-mail.
- Aplikacja używa jednej przykładowej organizacji Nordisk Bygg AB. Nie ma izolacji danych wielu klientów (tenant isolation).
- Boverket dostarcza ogólne współczynniki A1–A3, nie zweryfikowane współczynniki konkretnego produktu ani EPD.
- CO₂e jest szacunkiem dla wpisów z wybranym zgodnym współczynnikiem; nie ma konwersji jednostek. Niezgodność jednostki oznacza brak wyniku (null).
- Sumy ilościowe dla reuse/waste są ograniczone do kg; nie należy sumować różnych jednostek jako wspólnej ilości.
- PDF powstaje przez drukowanie w przeglądarce. Nie ma serwerowego generatora ani trwałej historii raportów.
- Współczynniki dodawane ręcznie nie są automatycznie zweryfikowane.

## 4. Główny przepływ użytkownika

1. Użytkownik otwiera Översikt i widzi zapisane projekty oraz podsumowania.
2. Tworzy projekt: nazwa, lokalizacja, data, status i opcjonalny opis.
3. Otwiera szczegóły projektu i wybiera dodawanie materiału.
4. Wpisuje nazwę, kategorię, typ, dodatnią ilość oraz jednostkę.
5. Przy typie Reuse formularz wymaga stanu materiału. Przy Waste można wybrać przeznaczenie albo jawne „Ej angivet”.
6. Opcjonalnie wybiera współczynnik, widząc jego jednostkę i źródło.
7. Frontend wysyła JSON do ASP.NET Core API. Backend weryfikuje projekt, reguły i wybrany współczynnik.
8. Backend oblicza CO₂e wyłącznie przy zgodnej jednostce.
9. EF Core zapisuje rekord w SQLite, a API zwraca 201 Created.
10. UI aktualizuje listę i statystyki. Rekord pozostaje w bazie po restarcie API.

### Pozostałe przepływy

- Edycja/usuwanie projektów i wpisów; UI pyta o potwierdzenie przed usunięciem. Usunięcie projektu kaskaduje do wpisów.
- Zmiana czynnika przelicza powiązane wyniki. Usunięcie czynnika odłącza wpisy i czyści stare CO₂e.
- Synchronizacja Boverket odbywa się przy starcie i co 24 godziny; istnieje też endpoint ręczny. Przy awarii źródła zachowany katalog nadal jest dostępny.
- Raport wybiera projekt i rodzaj, pokazuje podgląd aktualnych danych, a przeglądarka drukuje/zapisuje go jako PDF.

## 5. Reguły biznesowe i obliczenia

- Ilość musi być dodatnia.
- Reuse wymaga Condition; inne typy nie mogą mieć Condition.
- Wybrany EmissionFactorId musi istnieć, a wpis musi należeć do istniejącego projektu.
- Puste przeznaczenie odpadu zapisuje się jawnie jako „Ej angivet”.
- Bez współczynnika: EstimatedCO2e = null.
- Przy różnicy jednostek: EstimatedCO2e = null.
- Przy zgodnych jednostkach: EstimatedCO2e = round(ilość × kgCO2ePerUnit, 3).

Przykład arytmetyczny: 10 kg × 2,5 kg CO₂e/kg = 25 kg CO₂e. To wyłącznie przykład działania formuły, a nie twierdzenie o realnym współczynniku betonu.

Pokrycie klimatyczne w aplikacji to odsetek wpisów z obliczonym wynikiem, a nie udział masy ani miara dokładności. Suma emisji agreguje tylko obliczone wartości.

## 6. Architektura

```text
Przeglądarka
  └── Next.js App Router + React + TypeScript
        └── HTTP/JSON (fetch)
              └── ASP.NET Core Web API (C#)
                    ├── Controllers — endpointy i kody HTTP
                    ├── Services — reguły biznesowe i DTO
                    ├── Repositories — zapytania EF Core/LINQ
                    └── AppDbContext / EF Core
                          └── SQLite (ecobygg.db)

Usługa synchronizacji Boverket ── HTTP ──> publiczny katalog danych
```

Frontend: Next.js, React, TypeScript, Lucide. Klient HTTP w `frontend/lib/api.ts` centralizuje URL API, JSON, obsługę błędów, timeout i formatowanie szwedzkich liczb/dat.

Backend: ASP.NET Core Web API, C# / .NET 10. Kontroler obsługuje HTTP, serwis reguły biznesowe, a repozytorium zapytania do bazy. Interfejsy repozytoriów i serwisów pozwalają na Dependency Injection i testowanie.

Trwałość: EF Core 10 i SQLite. Relacje, limity pól i precyzja liczb są konfigurowane w AppDbContext. Baza jest inicjalizowana przy uruchomieniu przez EnsureCreated i powstaje w katalogu roboczym API.

Przepływ danych: formularz → klient API → kontroler → serwis/walidacja → repozytorium → EF Core → SQLite → DTO/JSON → widok.

## 7. Model danych

| Encja | Rola | Najważniejsze pola |
|---|---|---|
| Organization | Przykładowa organizacja i właściciel projektów | Id, Name, OrganizationNumber, CreatedAt |
| Project | Projekt budowlany | OrganizationId, Name, Location, StartDate, Status, CreatedAt, UpdatedAt |
| MaterialEntry | Materiał, reuse albo waste | ProjectId, opcjonalne EmissionFactorId, Quantity, Unit, Condition, WasteDestination, nullable EstimatedCO2e |
| EmissionFactor | Współczynnik i pochodzenie | MaterialName, Unit, KgCO2ePerUnit, Source, SourceReference, SourceVersion, IsDemoData, IsVerified |

Relacje: Organization 1 → wiele Projects; Project 1 → wiele MaterialEntries; EmissionFactor 0..1 → wiele MaterialEntries. Projekt usuwa wpisy kaskadowo. Usunięcie czynnika odłącza wpisy i czyści wynik. Usunięcie organizacji jest ograniczone.

## 8. UML — diagram klas

```mermaid
classDiagram
  class Organization {
    +int Id
    +string Name
    +string? OrganizationNumber
    +DateTime CreatedAt
  }
  class Project {
    +int Id
    +int OrganizationId
    +string Name
    +string? Description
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
    +string? WasteDestination
    +decimal? EstimatedCO2e
  }
  class EmissionFactor {
    +int Id
    +string MaterialName
    +string Unit
    +decimal KgCO2ePerUnit
    +string Source
    +string? SourceVersion
    +bool IsDemoData
    +bool IsVerified
  }
  Organization "1" --> "0..*" Project
  Project "1" --> "0..*" MaterialEntry
  EmissionFactor "0..1" --> "0..*" MaterialEntry
```

## 9. UML — diagram sekwencji zapisu wpisu

```mermaid
sequenceDiagram
  actor U as Użytkownik
  participant UI as Next.js / React
  participant API as ASP.NET Core Controller
  participant S as MaterialEntryService
  participant R as EntryRepository
  participant DB as EF Core / SQLite
  U->>UI: Wypełnia formularz i klika Zapisz
  UI->>API: POST /api/projects/{id}/entries (JSON)
  API->>S: CreateAsync(projectId, request)
  S->>R: Sprawdź projekt i wybrany czynnik
  R->>DB: SELECT projektu / czynnika
  DB-->>R: Dane albo brak rekordu
  R-->>S: Wynik sprawdzenia
  S->>S: Walidacja typu, stanu i jednostki
  alt prawidłowe dane
    S->>S: Oblicz CO₂e tylko przy zgodnej jednostce
    S->>R: Dodaj wpis i zapisz
    R->>DB: INSERT MaterialEntry
    DB-->>R: Zapisany rekord
    R-->>API: DTO wpisu
    API-->>UI: 201 Created + JSON
    UI-->>U: Zaktualizowana lista i statystyki
  else błąd lub brak projektu
    API-->>UI: 400 Bad Request albo 404 Not Found
    UI-->>U: Czytelny komunikat
  end
```

## 10. Fragment kodu

Uproszczony fragment odzwierciedlający regułę w MaterialEntryService:

```csharp
var factor = request.EmissionFactorId.HasValue
    ? await repository.GetFactorAsync(request.EmissionFactorId.Value, ct)
    : null;

var estimatedCO2e = factor is not null &&
    factor.Unit.Equals(request.Unit.Trim(), StringComparison.OrdinalIgnoreCase)
        ? decimal.Round(request.Quantity * factor.KgCO2ePerUnit, 3)
        : (decimal?)null;

var entry = new MaterialEntry
{
    ProjectId = projectId,
    MaterialName = request.MaterialName.Trim(),
    Category = request.Category.Trim(),
    EntryType = request.EntryType,
    Quantity = request.Quantity,
    Unit = request.Unit.Trim(),
    EmissionFactorId = factor?.Id,
    EstimatedCO2e = estimatedCO2e
};
```

Objaśnienie: serwis nie ufa samemu formularzowi; sprawdza istniejące rekordy i reguły. Obliczenie jest deterministyczne, jednostka musi pasować, a null oznacza brak obliczenia, nie zero emisji.

## 11. API

| Metoda | Endpoint | Znaczenie |
|---|---|---|
| GET / POST | /api/projects | Lista / utworzenie projektu |
| GET / PUT / DELETE | /api/projects/{id} | Odczyt / edycja / usunięcie projektu |
| GET / POST | /api/projects/{projectId}/entries | Lista / dodanie wpisów; filtr ?type=Reuse |
| GET / PUT / DELETE | /api/entries/{id} | Odczyt / edycja / usunięcie wpisu |
| GET | /api/emission-factors | Współczynniki z najnowszej wersji Boverket |
| POST | /api/emission-factors/sync | Ręczne odświeżenie katalogu |
| GET | /api/health | Kontrola dostępności |

Typowe kody: 200 OK, 201 Created, 204 No Content, 400 Bad Request dla błędnych danych/reguł, 404 Not Found dla brakującego zasobu, 503 Service Unavailable przy niedostępności źródła synchronizacji. Enumy w JSON są tekstowe.

## 12. Interfejs i raporty

UI jest po szwedzku, stosuje lokalizację sv-SE, jasne ciepłe tło i leśnozieloną nawigację. Główne sekcje: Översikt, Projekt, Material, Återbruk & avfall, Klimatpåverkan, Rapporter, Ustawienia. Formularze mają widoczne etykiety, pola zależne od typu oraz komunikaty ładowania, pustych danych i błędów.

Raporty obejmują przegląd materiałów, reuse/avfall i podsumowanie klimatu. Podgląd bazuje na bieżących zapisach projektu; drukowanie przez przeglądarkę może zapisać PDF. CSV eksportuje dane materiałowe.

Interpretacja danych: jednostki mieszane nie są jedną sumą; ponowne użycie jest wpisem dokumentacyjnym, nie automatycznym kredytem emisji; wynik CO₂e nie jest certyfikowaną deklaracją ani pełną LCA.

## 13. Testy

Osiem testów w `backend/EcoBygg.Tests/MaterialEntryServiceTests.cs` sprawdza: walidację limitów dziesiętnych niezależnie od kultury; obliczenie przy zgodnej jednostce; odrzucenie reuse bez stanu; brak wyniku przy niezgodnej jednostce; brak projektu; trwałość po ponownym otwarciu kontekstu SQLite; przeliczenie po zmianie czynnika; wyczyszczenie wyniku po usunięciu czynnika. Testy usługowe nie zastępują automatycznych testów przeglądarkowych end-to-end.

Uruchomienie testów: `dotnet test backend/EcoBygg.Tests/EcoBygg.Tests.csproj`.

## 14. Uruchomienie lokalne

Wymagane: Node.js/npm i .NET SDK zgodny z net10.0.

```powershell
# terminal 1
cd backend/EcoBygg.Api
dotnet run --urls http://localhost:5000

# terminal 2
cd frontend
npm install
npm run dev
```

Otwórz http://localhost:3000. Domyślne API: http://localhost:5000/api. Można je zmienić przez NEXT_PUBLIC_API_BASE_URL. Baza ecobygg.db powstaje w katalogu roboczym API; CORS konfiguruje FrontendOrigin.

## 15. Struktura repozytorium

```text
frontend/app/                 strony i trasy Next.js
frontend/components/          powtarzalne elementy UI i formularze
frontend/lib/api.ts           typy DTO, klient HTTP, formatowanie lokalne
backend/EcoBygg.Api/Controllers/ endpointy REST
backend/EcoBygg.Api/Contracts/   żądania, odpowiedzi i walidacja DTO
backend/EcoBygg.Api/Data/        encje EF Core i konfiguracja SQLite
backend/EcoBygg.Api/Repositories/ zapytania LINQ/EF Core
backend/EcoBygg.Api/Services/    reguły i synchronizacja Boverket
backend/EcoBygg.Tests/         testy usług i trwałości
docs/                         UML, test plan, checklisty i ten przewodnik
```

## 16. Proponowany przebieg prezentacji (10–12 slajdów)

1. **Tytuł:** EcoBygg — Build smarter. Waste less. Autor, TE4, data.
2. **Problem:** rozproszona dokumentacja materiałów i odpadów.
3. **Użytkownicy i cel:** szwedzkie MŚP budowlane i szybki obieg danych.
4. **Rozwiązanie:** projekt → wpis materiału/reuse/waste → podsumowanie → raport.
5. **Demo przepływu:** utworzenie projektu, dodanie materiału, zapis i statystyki.
6. **Interfejs:** szwedzki, responsywny, pokaż panel i formularz.
7. **Architektura:** Next.js/TypeScript → ASP.NET Core/C# → EF Core → SQLite.
8. **Model danych/UML:** organizacja, projekt, wpis, współczynnik i relacje.
9. **Reguła CO₂e:** ilość × współczynnik, zgodność jednostki, brak wyniku bez podstaw.
10. **Testy:** osiem przypadków, w tym trwałość SQLite i błędne jednostki.
11. **Ograniczenia i rozwój:** brak auth/izolacji tenantów, Boverket ogólne, brak certyfikowanej LCA.
12. **Podsumowanie i pytania.**

## 17. Gotowa instrukcja dla generatora prezentacji

Skopiuj wraz z tym plikiem:

> Stwórz prezentację PowerPoint (.pptx) po polsku na podstawie załączonego przewodnika EcoBygg. To indywidualny projekt full-stack TE4. Przygotuj 10–12 slajdów, format 16:9, profesjonalny skandynawski styl SaaS: jasne ciepłe tło, leśna zieleń, czytelne schematy, mało tekstu. Użyj krótkich punktów, diagramu architektury oraz UML klas i sekwencji; kod pokaż jako krótki listing. Zachowaj dokładne technologie: Next.js, React, TypeScript, ASP.NET Core, C#, EF Core i SQLite. Opisz demo od utworzenia projektu do trwałego zapisu materiału. Nie wymyślaj wyników, metryk ani funkcji. Wyraźnie zaznacz: logowanie jest prototypem, brak izolacji tenantów, współczynniki Boverket są ogólne, wynik CO₂e zależy od zgodności jednostek i jest szacunkiem, a raport nie jest certyfikowaną deklaracją ani pełną LCA. Dodaj krótkie notatki prelegenta do slajdów technicznych i zakończ podsumowaniem oraz pytaniami.

## 18. Odpowiedzi na pytania prowadzącego

**Dlaczego nie liczyć bez współczynnika?** Aby nie przedstawiać wymyślonej wartości jako danych środowiskowych.

**Dlaczego jednostki muszą się zgadzać?** Bez jawnej konwersji ton/kg wynik mógłby być błędny.

**Po co warstwy controller/service/repository?** Kontroler obsługuje HTTP, serwis reguły domenowe, repozytorium bazę; logikę można testować niezależnie od UI.

**Jak sprawdzono trwałość?** Test zapisuje rekord do tymczasowej bazy SQLite, zamyka kontekst i odczytuje rekord przez nowy kontekst.

**Czy reuse dowodzi oszczędności CO₂?** Nie. To udokumentowany wpis ponownego użycia; nie wylicza automatycznego kredytu za unikniętą produkcję.

**Co dalej?** Uwierzytelnianie i izolacja organizacji, testy e2e w przeglądarce oraz bardziej formalne migracje bazy.

