# Characters Feature

A Characters modul a Firebase-ben tárolt karakterek listázásáért és részletes megjelenítéséért felel.

## Funkciók

- Firebase READ
- keresés név és kaszt alapján
- kaszt szerinti szűrés
- equipment állapot szerinti szűrés
- rendezés név, szint, HP, attack, defense és gold alapján
- reszponzív karakterkártyák
- karakter részletező oldal
- stat barok
- equipment slotok
- 12 slotos inventory preview
- skill kártyák
- loading, error és empty state

## Adatfolyam

```text
Firebase
  → characterService.js
  → CharactersPage / CharacterDetailsPage
  → megjelenítő komponensek
```

## Képforrás

A portrék a Flare Portrait Pack előnézeti képéből készített kivágások.
Az eredeti művek alkotója Justin Nichol, a Flare Project közreműködésével.
Licenc: CC-BY-SA 3.0 / GPL.
Forrás: https://opengameart.org/content/flare-portrait-pack-number-one

A kivágott képek kizárólag oktatási projektben szerepelnek. Publikáláskor az attribúciót meg kell tartani.
