# Wo gehört was hin? Regeln für die Zuordnung

Diese Regeln gelten für jeden Eintrag, auch für neue. Die Themen mit Stichwörtern stehen in `daten/lehrplan.json`.

## Quellen
- Mathematik Sek I: Rahmenlehrplan Mathematik (Klassen 5 bis 9/10)
- Naturwissenschaften 5/6: Rahmenlehrplan Naturwissenschaften, acht Themenfelder (`n1` bis `n8`)
- Biologie, Physik, Chemie: Lehrpläne Klassen 7 bis 9/10, je zwölf Themenfelder (`b…`, `p…`, `c…`)
- Physik und Biologie Oberstufe: Lehrpläne Sek II
- Mathematik und Chemie Oberstufe: Lehrplantext lag nicht vor, deshalb nur nach Thema sortiert

## Schreibweise in `lp`
`["p10","w","10"]` heißt: Thema `p10`, steht **w**örtlich im Lehrplan, Klasse 10 laut Lehrkraft. `"s"` heißt: passt nur sinngemäß. Der dritte Wert entfällt meistens.

1. Zuerst im Lehrplantext nach dem Fachbegriff suchen. Kommt er vor: `w`.
2. Kommt nur das übergeordnete Thema vor: `s`.
3. Passt nichts: `lp` leer lassen. Nicht raten.
4. Nur Klassen nennen, in denen das Thema neu gelernt wird, nicht alle, in denen man es noch brauchen könnte.

## Angaben der Lehrkraft (gehen vor)
- **Kräfte und Hebel gehören in Klasse 10, nicht in die Oberstufe.** Das gilt für Kräfte an einem Körper, Kräfteaddition, schiefe Ebene, Kraftmesser, Hebel, Drehmoment, Rollen und Seile.

## Physik
Der Lehrplan kennt Lernjahre statt Klassen: TF 1 bis 4 im ersten, TF 5 bis 8 im zweiten, TF 9 bis 12 im dritten Lernjahr. Daraus folgt hier: erstes Lernjahr 7/8, zweites 7/8 und 9/10, drittes 9/10. TF 4 steht zusätzlich bei 9/10.
- Einfache Maschinen, Rolle, Flaschenzug, Energieerhaltung: TF 10
- Stromkreis und Schaltzeichen schon in Nawi 5/6 (`n6`), Größen im Stromkreis: TF 9
- Linse und Spiegel: TF 2. Schwingung, Amplitude, Frequenz: TF 1
- Würfe, Kreisbewegung, elektrisches Feld, Lorentzkraft, Schwingungen, Wellen: Oberstufe

## Mathematik
- Trapez und Drachenviereck erst 7/8, Parallelogramm und Raute schon 5/6
- Baumdiagramm: 5/6 als Zählhilfe, 9/10 mit Pfadregeln. Vierfeldertafel: 9/10
- Boxplot und Median: 7/8. Kreisdiagramm: 5/6
- Kegel, Kugel, Pyramide: 5/6 als Form, Volumen und Oberfläche 9/10
- Nicht im Lehrplan: Polarkoordinaten, Netzwerke

## Biologie
- Kreuzungsschema, Genotyp, DNA: TF 10. Stammbaum der Arten, Selektion: TF 2
- Räuber-Beute und Nahrungsnetz: Nawi 5/6 (`n4`) und Oberstufe (`bo3`)
- Enzyme und Osmose: Oberstufe (`bo1`)

## Datenschutzpunkt `ds`
- `gruen`: Datenschutzseite gelesen, keine Konten, keine personenbezogenen Daten, keine Werbung
- `gelb`: Schüler tippen einen Namen ein oder brauchen ein Konto
- `rot`: Schülerdaten liegen auf einem Server
- `offen`: noch nicht gelesen. Nie auf Verdacht `gruen` setzen.
