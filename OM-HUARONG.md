# Huarong – Kinas skjutklossar

Appen ligger på Shipholm som **publicerad sajt** (ingen git-repo), så det som
finns här är den byggda sajten precis som den serveras.

2026-11-27: `assets/index-*.js` patchades för hand. Funktionen som spelar en
rad gjorde så här:

    spela /ljud/<id>.mp3  ->  .catch(talsyntes)

Det gav två röster samtidigt när en fil saknades eller när `play()` avbröts på
iPad. Nu spelas bara mp3; saknas filen blir appen tyst. Ingen talsyntes i
någon fil (kontrollerat med `verktyg/vakta-live.py`).
