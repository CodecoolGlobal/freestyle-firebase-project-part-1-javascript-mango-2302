# Characters Feature -- Mentor README

## 1. Mi ennek a modulnak a célja?

A `characters` feature az RPG Dungeon Manager alkalmazás karakterkezelő
része.

A cél nem csak az volt, hogy kiírjuk a Firebase-ből érkező karaktereket,
hanem hogy egy olyan React feature készüljön, amelyen keresztül jól
gyakorolhatók a projektben fontos alapok:

-   komponensekre bontás;
-   props használata;
-   state kezelés;
-   `useEffect`;
-   aszinkron Firebase adatlekérés;
-   `map`, `filter`, `sort`;
-   controlled inputok;
-   React Router;
-   dinamikus route paraméter;
-   utility függvények;
-   service réteg;
-   statikus assetek kezelése;
-   loading / error / empty state;
-   reszponzív UI;
-   feature-alapú mappastruktúra.

A fontos gondolat: **egy oldal nem egyetlen nagy komponens**.

A Characters oldal több kisebb rész együttműködéséből áll.

------------------------------------------------------------------------

# 2. Adatfolyam -- honnan jön egy karakter?

A karakterek alapadatai a Firebase Realtime Database-ben vannak.

Például egy karakter logikailag ilyen adatokat tartalmaz:

``` js
{
  id: 1,
  name: "Arthas",
  class: "Paladin",
  level: 1,
  hp: 129,
  attack: 26,
  defense: 21,
  gold: 100,
  equipment: {
    weapon: "",
    armor: "",
    shield: "",
    accessory: ""
  }
}
```

A React alkalmazás nem közvetlenül minden komponensből éri el a
Firebase-t.

Az adat útja:

``` text
Firebase
   ↓
characterService
   ↓
CharactersPage
   ↓
CharacterList
   ↓
CharacterCard
   ↓
CharacterPortrait
```

Ez szándékos szétválasztás.

------------------------------------------------------------------------

# 3. Miért van service réteg?

A Firebase-lekéréseket a feature service fájlja kezeli.

A komponens feladata elsősorban a UI és a state kezelése legyen, ne az
adatbázis részleteinek ismerete.

Rosszabb megközelítés:

``` jsx
function CharacterCard() {
  // Firebase ref
  // get()
  // snapshot
  // adatkonvertálás
  // JSX
}
```

Ezzel a kártya túl sok feladatot kapna.

Jobb:

``` text
service → adatot kér
page    → állapotot kezel
card    → megjelenít
```

Ez a **Separation of Concerns** egyik egyszerű példája.

------------------------------------------------------------------------

# 4. CharactersPage -- a feature vezérlő komponense

A Characters oldal magasabb szintű komponense felelős az oldal
állapotáért.

Tipikus state-ek:

``` js
const [characters, setCharacters] = useState([]);
const [isLoading, setIsLoading] = useState(true);
const [errorMessage, setErrorMessage] = useState("");
```

A három állapot különböző dolgot jelent.

### `characters`

A Firebase-ből betöltött karakterek.

### `isLoading`

Jelzi, hogy folyamatban van-e az adatlekérés.

### `errorMessage`

Ha a lekérés sikertelen, itt tároljuk a felhasználónak megjelenítendő
hibát.

------------------------------------------------------------------------

# 5. Miért kell `useEffect`?

Az adatokat az oldal megjelenésekor szeretnénk lekérni.

Erre használjuk:

``` js
useEffect(() => {
  async function loadCharacters() {
    // adatlekérés
  }

  loadCharacters();
}, []);
```

Az üres dependency array:

``` js
[]
```

azt jelenti, hogy az effect a komponens első megjelenése után fusson le.

Ez tipikus React minta API/Firebase adatlekérésnél.

------------------------------------------------------------------------

# 6. Loading és error state

Nem feltételezzük, hogy az adat azonnal rendelkezésre áll.

Ezért például:

``` jsx
if (isLoading) {
  return <LoadingSpinner />;
}
```

Hiba esetén pedig külön állapot jelenik meg.

Ez azért fontos, mert egy valós alkalmazásban:

-   lehet lassú internet;
-   lehet Firebase hiba;
-   lehet jogosultsági probléma;
-   lehet üres adatbázis.

A UI-nak ezekre is reagálnia kell.

------------------------------------------------------------------------

# 7. CharacterList -- miért külön komponens?

A lista feladata a karakterek végigjárása:

``` jsx
characters.map((character) => (
  <CharacterCard
    key={character.id}
    character={character}
  />
))
```

Itt két fontos React alapelv jelenik meg.

## `map`

A tömb minden eleméből JSX elemet készítünk.

## `key`

``` jsx
key={character.id}
```

A React ennek segítségével tudja hatékonyan követni a lista elemeit.

A `key` lehetőleg stabil, egyedi azonosító legyen.

------------------------------------------------------------------------

# 8. CharacterCard -- mit csinál?

A `CharacterCard` egyetlen karakter összefoglaló nézetét jeleníti meg.

Többek között:

-   portré;
-   név;
-   class;
-   level;
-   HP;
-   attack;
-   defense;
-   gold;
-   equipment állapot;
-   részletező oldal linkje.

A komponens propsként kapja meg a karaktert:

``` jsx
function CharacterCard({ character }) {
```

Ez fontos.

A kártyának nem kell újra Firebase-lekérést végeznie.

A szülő már megszerezte az adatot, és továbbadja.

``` text
CharactersPage
     ↓ props
CharacterList
     ↓ props
CharacterCard
```

------------------------------------------------------------------------

# 9. HP progress bar

A HP vizuálisan is megjelenik.

Például:

``` js
const hpPercent = Math.min(
  100,
  Math.max(0, Number(character.hp) || 0),
);
```

Miért ilyen hosszú?

### `Number(character.hp)`

Biztosítjuk, hogy számmal dolgozzunk.

### `|| 0`

Ha az érték hibás vagy hiányzik, legyen 0.

### `Math.max(0, ...)`

Nem engedünk negatív százalékot.

### `Math.min(100, ...)`

Nem engedünk 100%-nál nagyobb CSS szélességet.

Ezután:

``` jsx
<span style={{ width: `${hpPercent}%` }} />
```

A Reactből dinamikusan vezéreljük a CSS szélességet.

------------------------------------------------------------------------

# 10. Equipment

Minden karakter kapott equipment struktúrát akkor is, ha induláskor
nincs felszerelése.

Például:

``` js
equipment: {
  weapon: "",
  armor: "",
  shield: "",
  accessory: ""
}
```

Ez jobb, mintha egyes karaktereknél létezne `equipment`, másoknál pedig
nem.

Így a frontend kiszámítható adatstruktúrával dolgozhat.

A `hasEquipment(character)` utility ellenőrzi, hogy van-e ténylegesen
felszerelt tárgy.

A kártyán ennek megfelelően jelenhet meg:

``` text
Equipped
```

vagy:

``` text
No equipment
```

## Miért utility?

Mert ez üzleti/logikai ellenőrzés, nem maga a megjelenítés.

Ha ugyanerre a logikára több komponensnek szüksége van, nem akarjuk
mindenhol újra megírni.

------------------------------------------------------------------------

# 11. Keresés

A Characters oldal keresője controlled input.

Tipikus minta:

``` jsx
<input
  value={searchTerm}
  onChange={(event) => setSearchTerm(event.target.value)}
/>
```

A React state tárolja az input aktuális értékét.

Ezután `filter()` segítségével szűrhetjük a karaktereket.

Például névre vagy classra:

``` js
characters.filter((character) => {
  const searchValue = searchTerm.toLowerCase();

  return (
    character.name.toLowerCase().includes(searchValue) ||
    character.class.toLowerCase().includes(searchValue)
  );
});
```

Itt fontos JavaScript témák:

-   `filter`;
-   `includes`;
-   `toLowerCase`;
-   callback függvény.

------------------------------------------------------------------------

# 12. Class filter

A class dropdown lehetővé teszi például csak a Paladin, Mage vagy Rogue
karakterek megjelenítését.

Az alapelv:

``` js
characters.filter(...)
```

Nem módosítjuk az eredeti karaktertömböt.

Egy **új tömböt** hozunk létre a megjelenítéshez.

Ez Reactben különösen fontos gondolkodásmód:

> A state-et nem akarjuk közvetlenül módosítani.

------------------------------------------------------------------------

# 13. Equipment filter

A felhasználó külön szűrhet:

-   minden karakterre;
-   felszerelt karakterekre;
-   felszerelés nélküli karakterekre.

Ehhez újra felhasználható a:

``` js
hasEquipment(character)
```

utility.

Ez jó példa arra, miért érdemes a logikát kis függvényekre bontani.

------------------------------------------------------------------------

# 14. Rendezés -- `sort`

A Characters oldal többféle rendezést tud kezelni, például:

-   név;
-   level;
-   HP;
-   attack;
-   defense;
-   gold.

Fontos:

``` js
sort()
```

módosítja az eredeti tömböt.

Ezért React state esetén inkább:

``` js
[...characters].sort(...)
```

A spread:

``` js
[...characters]
```

másolatot készít a tömbről.

Így az eredeti state nem változik meg közvetlenül.

Ez vizsgán is fontos JavaScript/React alapelv.

------------------------------------------------------------------------

# 15. A filterek sorrendje

A megjelenített karakterek logikája gondolatban ilyen pipeline:

``` text
Firebase characters
       ↓
search
       ↓
class filter
       ↓
equipment filter
       ↓
sort
       ↓
CharacterList
```

Nem kell minden egyes művelet után új state-et létrehozni.

Az eredeti karakterlista maradhat a state-ben, és abból számítjuk ki a
megjelenítendő listát.

------------------------------------------------------------------------

# 16. CharacterPortrait -- miért külön komponens?

A portré megjelenítését kivettük a `CharacterCard` komponensből.

A kártyában elég:

``` jsx
<CharacterPortrait
  character={character}
  size="card"
/>
```

A `CharacterPortrait` felel:

-   a kép kiválasztásáért;
-   az `<img>` megjelenítéséért;
-   alt textért;
-   class badge-ért;
-   méretvariációért.

Így ugyanaz a komponens használható:

``` text
CharacterCard
CharacterDetails
```

oldalon is.

Ez a komponens-újrafelhasználás egyik egyszerű példája.

------------------------------------------------------------------------

# 17. Miért nem Firebase-ben vannak a portrék?

A karakter játékadatai Firebase-ben vannak.

A portrék viszont a React alkalmazás statikus assetjei:

``` text
src/assets/characters/
```

Például:

``` text
arthas.png
lyra.png
kael.png
...
```

A két felelősséget különválasztottuk.

``` text
Firebase
→ karakteradat

src/assets
→ alkalmazás grafikai asset
```

Ehhez készült a:

``` text
characterImages.js
```

mapping.

------------------------------------------------------------------------

# 18. `characterImages.js`

A karakter ID alapján rendeljük hozzá a portrét.

Példa:

``` js
export const characterImages = {
  1: arthas,
  2: lyra,
  3: kael,
};
```

Majd:

``` js
export function getCharacterImage(characterId) {
  return characterImages[Number(characterId)];
}
```

Miért ID?

Mert az ID stabilabb kapcsolat, mint a név.

Ha például:

``` text
Arthas
```

nevét később átírjuk, az `id: 1` továbbra is ugyanaz a karakter marad.

A `Number()` azért hasznos, mert route/Firebase környezetben az ID néha
stringként érkezhet:

``` js
"1"
```

------------------------------------------------------------------------

# 19. React Router -- részletező oldal

A kártyán:

``` jsx
<Link to={`/characters/${character.id}`}>
  View character
</Link>
```

Ha Arthas ID-ja 1:

``` text
/characters/1
```

lesz az URL.

A route tehát dinamikus.

Például:

``` jsx
<Route
  path="/characters/:characterId"
  element={<CharacterDetailsPage />}
/>
```

A:

``` text
:characterId
```

route paraméter.

------------------------------------------------------------------------

# 20. `useParams`

A részletező oldalon kiolvasható az URL-ben lévő ID:

``` js
const { characterId } = useParams();
```

Ha az URL:

``` text
/characters/12
```

akkor:

``` js
characterId === "12"
```

Fontos: route paraméter általában **string**.

Ezért ID összehasonlításnál figyelni kell a típusra.

Például:

``` js
Number(characterId)
```

------------------------------------------------------------------------

# 21. Character Details oldal

A részletező oldal célja, hogy egyetlen karakterről több információt
mutasson.

Itt jelenhet meg:

-   nagy portré;
-   név;
-   class;
-   level;
-   HP;
-   mana;
-   attack;
-   defense;
-   XP;
-   gold;
-   equipment;
-   inventory;
-   skills.

A listaoldal összefoglal.

A details oldal részletez.

Ez gyakori alkalmazásminta:

``` text
LIST PAGE
   ↓
DETAIL PAGE
```

------------------------------------------------------------------------

# 22. Inventory

Az inventory külön vizuális blokkot kapott.

A cél az volt, hogy ne egy hatalmas CharacterDetails komponensben legyen
minden.

A későbbiekben innen lehet továbbfejleszteni például:

-   item kiválasztás;
-   equip;
-   unequip;
-   item törlés;
-   inventory limit;
-   rarity;
-   item tooltip.

A jelenlegi struktúra tehát nem csak a mostani UI miatt készült, hanem
azért is, hogy később legyen hova bővíteni.

------------------------------------------------------------------------

# 23. Skills

A karakter skilljeit külön kártyákon lehet megjeleníteni.

Ha a skills tömb:

``` js
skills: [
  {
    name: "Holy Strike",
    damage: 20
  }
]
```

akkor tipikusan:

``` jsx
character.skills.map((skill) => (
  <SkillCard
    key={skill.name}
    skill={skill}
  />
))
```

Ez ugyanaz a komponens/lista gondolkodás, mint a karaktereknél.

------------------------------------------------------------------------

# 24. Miért van sok kisebb komponens?

Nem azért, mert „Reactben mindent külön fájlba kell rakni".

Hanem azért, mert egy komponensnek lehetőleg legyen világos feladata.

Például:

``` text
CharactersPage
→ oldal állapota

CharacterFilters
→ keresés / szűrés / rendezés UI

CharacterList
→ lista

CharacterCard
→ egy karakter összefoglalója

CharacterPortrait
→ portré

CharacterDetails
→ részletes karakteradatok

Equipment
→ felszerelés

Inventory
→ inventory

SkillCard
→ egy skill
```

Ha minden egy fájlban lenne, gyorsan több száz soros komponens
keletkezne.

------------------------------------------------------------------------

# 25. Feature-based mappastruktúra

A projektben a Characters saját feature.

Logikailag:

``` text
src/
└── features/
    └── characters/
        ├── components/
        ├── pages/
        ├── services/
        ├── utils/
        └── index.js
```

A feature-höz tartozó dolgokat igyekszünk együtt tartani.

Ez jobb, mint egy hatalmas globális:

``` text
components/
```

mappába beledobálni az egész alkalmazás minden komponensét.

------------------------------------------------------------------------

# 26. `index.js` -- barrel export

Egy feature `index.js` fájlja egyszerűsítheti az importokat.

Ahelyett, hogy kívülről a belső mappaszerkezetet ismernénk:

``` js
import CharactersPage from "./features/characters/pages/CharactersPage/CharactersPage";
```

használható rendezettebb exportstruktúra.

Ennek előnye, hogy a feature belső szerkezete kevésbé szivárog ki az
alkalmazás többi részébe.

------------------------------------------------------------------------

# 27. CSS -- miért komponensenként?

Például:

``` text
CharacterCard/
├── CharacterCard.jsx
└── CharacterCard.css
```

A komponens kódja és stílusa egymás mellett található.

Ha a CharacterCard kinézetét akarjuk módosítani, pontosan tudjuk, hol
keressük.

Ez különösen csapatmunkánál hasznos.

------------------------------------------------------------------------

# 28. A portrék készítése

A karakterportrék egy közös dark-fantasy képi világhoz készültek, hogy
illeszkedjenek:

-   a dungeon képekhez;
-   a dashboard hátteréhez;
-   a fekete/arany UI-hoz.

A nagy karakterképet egy külön fejlesztői script darabolta fel.

``` text
scripts/
└── character_split.js
```

A script nem az alkalmazás runtime része.

Ez egy **development utility**.

A kimenet:

``` text
src/assets/characters/
```

A script használatával jól elkülönül:

``` text
scripts → fejlesztői segédeszközök
src     → alkalmazáskód
```

------------------------------------------------------------------------

# 29. Miért nincs a split script a `src` alatt?

Mert a böngészőben futó React alkalmazásnak nincs rá szüksége.

Nem akarjuk bundle-ölni.

Csak fejlesztés közben használjuk assetek előállítására.

Ezért helye:

``` text
/scripts
```

és nem:

``` text
/src
```

------------------------------------------------------------------------

# 30. Mit lehet még továbbfejleszteni?

A Characters feature jelenlegi állapota jó alap, de rengeteg
továbbfejlesztési lehetőség van.

### CRUD

-   új karakter létrehozása;
-   karakter módosítása;
-   karakter törlése.

### Equipment

-   item felszerelése;
-   item levétele;
-   stat módosítás equipment alapján.

### Inventory

-   Firebase-alapú inventory;
-   item hozzáadása;
-   item eltávolítása;
-   inventory capacity.

### Progression

-   XP növelése;
-   level up;
-   stat növekedés;
-   új skill unlock.

### UX

-   filter reset;
-   pagination;
-   confirmation modal;
-   toast notification;
-   skeleton loading.

### Login után

-   user-specifikus karakterek;
-   csak saját karakter módosítható;
-   Firebase Auth + database rules.

------------------------------------------------------------------------

# 31. Hol keress hibát?

## Nem jelennek meg karakterek

Ellenőrizd:

1.  Firebase kapcsolat;
2.  service;
3.  `snapshot.exists()`;
4.  visszatérési érték;
5.  CharactersPage state;
6.  Console;
7.  Network/Firebase hibák.

## Karakter megvan, de kép nincs

Ellenőrizd:

``` text
src/assets/characters
```

majd:

``` text
characterImages.js
```

és:

``` js
getCharacterImage(character.id)
```

## Rossz portré jelenik meg

Valószínűleg az ID → image mapping hibás.

## Details oldal nem talál karaktert

Ellenőrizd:

``` js
useParams()
```

és hogy string/number összehasonlítás történik-e.

## Filter nem működik

Ellenőrizd:

-   controlled input state;
-   `filter()` feltétel;
-   kis/nagybetű kezelés;
-   valóban a filtered listát adod-e át a CharacterListnek.

## Sort furcsán működik

Ne közvetlenül a state tömböt rendezd.

Inkább:

``` js
[...characters].sort(...)
```

------------------------------------------------------------------------

# 32. Debug gondolkodás

Ne véletlenszerűen módosíts kódot.

Kövesd az adat útját.

Példa:

``` text
Firebase
↓
megérkezett?
↓
service visszaadta?
↓
page setState megtörtént?
↓
filter kidobta?
↓
list megkapta?
↓
card megkapta?
↓
portrait kapott ID-t?
```

Ideiglenesen használható:

``` js
console.log(character);
```

de ha megtaláltad a hibát, a felesleges debug `console.log` kerüljön ki.

------------------------------------------------------------------------

# 33. Juniornak fontos React tanulságok

Ha ebből a feature-ből csak néhány dolgot jegyzel meg, ezek legyenek:

1.  **A state adatot tárol, a props adatot ad tovább.**
2.  **A `useEffect` alkalmas külső adat betöltésének elindítására.**
3.  **A `map()` megjelenít, a `filter()` kiválogat, a `sort()` rendez.**
4.  **A state-et ne módosítsd közvetlenül.**
5.  **A nagy komponenseket felelősség alapján bontsd kisebbekre.**
6.  **Firebase-logika menjen service-be, ne minden UI komponensbe.**
7.  **Az ismétlődő logika mehet utility függvénybe.**
8.  **A route paraméter stringként érkezhet.**
9.  **Loading, error és empty state egy valódi alkalmazás része.**
10. **Először értsd az adat útját, utána debugolj.**

------------------------------------------------------------------------

# 34. Hogyan mondd el mentoráláskor?

A Characters feature-t érdemes ebben a sorrendben bemutatni:

``` text
1. Firebase-ben vannak a karakteradatok.
2. A service lekéri őket.
3. A page state-ben eltároljuk őket.
4. Loading/error állapotot kezelünk.
5. Search/filter/sort alapján előállítjuk a megjelenítendő tömböt.
6. CharacterList mapeli a tömböt.
7. CharacterCard propsként megkap egy karaktert.
8. CharacterPortrait ID alapján kiválasztja a statikus portrét.
9. Linkkel elmegyünk a dinamikus details route-ra.
10. useParams segítségével meghatározzuk, melyik karaktert kell megjeleníteni.
```

Ha ezt a folyamatot érted, akkor nem csak ezt az egy feature-t érted.

Ugyanez a gondolkodás használható később:

``` text
Dungeons
Quests
Items
Events
Users
```

feature-öknél is.

------------------------------------------------------------------------

# 35. Rövid architektúra

``` text
                    FIREBASE
                       │
                       ▼
               characterService
                       │
                       ▼
                CharactersPage
                       │
              ┌────────┴────────┐
              ▼                 ▼
       CharacterFilters     CharacterList
                                │
                                ▼
                         CharacterCard
                                │
                                ▼
                       CharacterPortrait
                                │
                                ▼
                       characterImages.js
                                │
                                ▼
                    assets/characters/*.png


CharacterCard
      │
      │ Link /characters/:id
      ▼
CharacterDetailsPage
      │
      ├── CharacterPortrait
      ├── Stats
      ├── Equipment
      ├── Inventory
      └── Skills
```

------------------------------------------------------------------------

# 36. Végső gondolat

A feature legfontosabb része nem a kinézet.

A lényeg az, hogy a felelősségeket szétválasztottuk:

``` text
Firebase       → adatforrás
service        → adatlekérés
page           → state / oldalvezérlés
utils          → újrahasználható logika
components     → megjelenítés
router         → navigáció
assets         → statikus képek
```

Ez teszi a kódot könnyebben:

-   olvashatóvá;
-   javíthatóvá;
-   tesztelhetővé;
-   bővíthetővé;
-   csapatban fejleszthetővé.

A cél nem az, hogy minél több fájl legyen.

A cél az, hogy **amikor valamit javítani kell, tudd, melyik fájl felel
érte és miért**.
