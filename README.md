# teacher.dev Übersicht

Private, inoffizielle Übersicht der kostenlosen Unterrichts-Apps von [teacher.dev](https://www.teacher.dev), geprüft am Lehrplan Rheinland-Pfalz.

**Seite:** https://4shorty4.github.io/teacher-dev/

- `daten/katalog.json` geprüfter Grundbestand
- `daten/neu.json` von der wöchentlichen Prüfung gefundene neue Einträge
- `daten/ergaenzt.json` Beschreibung und Lehrplan zu neuen Einträgen, überschreibt gleiche `id`
- `daten/lehrplan.json` Lehrplanthemen mit Stichwörtern, Regeln in `ZUORDNUNG.md`
- `werkzeug/daten-pruefen.mjs` prüft alle Angaben vor dem Hochladen
- `werkzeug/pruefen.mjs` wöchentliche Prüfung (GitHub Action, sonntags): neue Apps suchen, Links testen, Bildschirmfotos

Sterne, Notizen und Mappen bleiben auf dem eigenen Gerät und landen nie hier.

Beispielbilder der Grafikgeneratoren: gemeinfrei (CC0) von teacher.dev. Schriften: Lexend und Atkinson Hyperlegible (SIL Open Font License). QR-Code: qrcode-generator (MIT).
