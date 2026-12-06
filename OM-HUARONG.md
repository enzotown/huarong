# Huarong – Kinas skjutklossar

Appen ligger på Shipholm som **publicerad sajt** (ingen git-repo), så det som
finns här är den byggda sajten precis som den serveras.

2026-11-27: `assets/index-*.js` patchades för hand. Funktionen som spelar en
rad gjorde så här:

    spela /ljud/<id>.mp3  ->  .catch(talsyntes)

Det gav två röster samtidigt när en fil saknades eller när `play()` avbröts på
iPad. Nu spelas bara mp3; saknas filen blir appen tyst. Ingen talsyntes i
någon fil (kontrollerat med `verktyg/vakta-live.py`).

2026-12-06: `assets/index-*.js` patchades för hand igen, för Skolappars snutt
(`kotten.js`, klassläget): ett pussel är en runda. `round_start` och `level`
(1–3) när ett pussel börjar, `round_done` (100) när det är löst, `hint` när
Ledtråd slås på. Filnamnet är detsamma.
