# Lähdekirjasto (lahdekirjasto.fi)

Staattinen sivusto GitHub Pagesille. Ei rakennusvaihetta.

- `/` avaus: logo, klikkaus, kirja laskeutuu ja aukeaa, siirtymä lukijaan
- `/hortus-sanitatis/osa-1/` ... `osa-5/` lukija, jaettu koodi kansiossa `lukija/` (osasivut: `python3 tools/build_reader_pages.py`)
- `/etusivu/`, genresivut ja `/kauppa/` generoidaan: `python3 tools/build_pages.py`
- Kirjat, genret ja kuukauden lukukokemus: `data/books.json` (`featured_from` = päivä, josta alkaen kirja on etusivulla)
- Suomennos omaksi: https://payhip.com/Lahdekirjasto
