# RPG Dungeon Manager -- Dashboard Dokumentáció

> Mentor jellegű technikai dokumentáció a Dashboard feature működéséről.

## Cél

A Dashboard a játék központi áttekintő oldala. Feladata, hogy egyetlen
helyen összefoglalja a dungeon rendszer állapotát, és gyors képet adjon
a karakterekről, küldetésekről, dungeonökről és egyéb adatokról.

---

# Architektúra

    Firebase Realtime Database
                │
                ▼
    dashboardService.js
                │
                ▼
    DashboardPage.jsx
          │
          ├── DashboardStats
          │      └── DashboardStatCard
          │
          └── DashboardSummary
                 ▲
                 │
    createDashboardSummary.js

### Felelősségi körök

- **dashboardService.js** -- adatlekérés Firebase-ből.
- **DashboardPage.jsx** -- state kezelés és komponensek összekötése.
- **DashboardStats** -- statisztikai kártyák kirajzolása.
- **DashboardStatCard** -- egyetlen statisztikai kártya.
- **DashboardSummary** -- számított összegzések megjelenítése.
- **createDashboardSummary.js** -- üzleti logika (összesítés,
  számítások).

---

# Mappastruktúra

```text
src/
├── components/
│   ├── LoadingSpinner/
│   └── PageTitle/
│
├── features/
│   └── dashboard/
│       ├── components/
│       │   ├── DashboardStatCard/
│       │   ├── DashboardStats/
│       │   ├── DashboardSummary/
│       │   └── DashboardEmptyState/
│       ├── pages/
│       │   └── DashboardPage/
│       ├── services/
│       │   └── dashboardService.js
│       ├── utils/
│       │   └── createDashboardSummary.js
│       └── index.js
```

---

# Firebase

A Dashboard közvetlenül nem kommunikál Firebase-rel.

Ez a feladat kizárólag a `dashboardService.js` fájlé.

Előnyök:

- könnyebb tesztelés
- újrahasznosítható szolgáltatás
- különválasztott üzleti logika

---

# Promise.all()

Több Firebase lekérést párhuzamosan indítunk.

Előny:

- gyorsabb betöltés
- nem várjuk meg egymás után az egyes adatokat

---

# DashboardPage

Feladata:

- useEffect indításkor
- dashboardService meghívása
- state-ek kezelése
- Loading
- Error
- komponensek összekötése

State-ek:

```js
dashboardData;
isLoading;
errorMessage;
```

---

# Loading State

Amíg Firebase válaszol:

    LoadingSpinner

Ez jobb felhasználói élményt ad, mint az üres oldal.

---

# Error State

Ha adatlekérés sikertelen:

    Unable to load dashboard.

A felhasználó visszajelzést kap.

---

# Empty State

Ha az adatbázis üres:

    No characters found.

Nem nullákat mutatunk, hanem érthető üzenetet.

---

# DashboardStats

A DashboardStats nem hat külön komponenst ír ki kézzel.

Ehelyett egy tömböt készít:

```js
const stats = [...]
```

majd

```js
stats.map(...)
```

Segítségével automatikusan létrehozza a kártyákat.

Előny:

- könnyű bővíteni
- nincs ismétlődő JSX

---

# DashboardStatCard

Egyetlen feladata:

- kap egy stat objektumot
- megjeleníti

Nem számol.

Nem kér adatot.

Csak renderel.

---

# DashboardSummary

Itt jelennek meg az összesített információk.

Példák:

- Total Gold
- Average Level
- Completed Quests
- Highest Level Character

---

# createDashboardSummary()

Ez a Dashboard "agya".

Itt használjuk:

- reduce()
- filter()

Feladata:

- összes arany
- átlag szint
- teljesített küldetések
- legerősebb karakter

Minden számítás itt történik.

---

# Használt React témák

- Components
- Props
- useState
- useEffect
- Conditional Rendering
- map()
- reduce()
- filter()
- Feature based architecture

---

# Miért Feature alapú?

Nem komponens típus szerint rendezünk.

Hanem funkció szerint.

    dashboard/
    characters/
    quests/
    inventory/

Ez nagy projektnél sokkal átláthatóbb.

---

# Jövőbeli fejlesztések

## Login után

- Saját karakterek
- Saját dungeonök
- User Profile
- Jogosultságok

## Dashboard

- Activity Feed
- Last Quest
- Notifications
- Charts
- Guild News

---

# Mentor megjegyzések

Erősségek:

- tiszta komponens felépítés
- külön service réteg
- külön util réteg
- újrahasznosítható komponensek
- jól bővíthető

Fejleszthető:

- Unit tesztek
- TypeScript
- React Query
- Memoization
- Skeleton loading
- Error Boundary
- Lazy Loading

---

# Összegzés

A Dashboard célja nem csak adatok megjelenítése, hanem egy jól
elkülönített, könnyen bővíthető React feature létrehozása.

A jelenlegi megoldás jó alapot biztosít a login, CRUD műveletek és a
későbbi felhasználó-specifikus funkciók számára.
