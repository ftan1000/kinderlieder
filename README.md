# Kinderlieder

Ein statisches, deutschsprachiges Liederbuch für GitHub Pages.

## Lieder ergänzen

Die Einträge stehen in [catalog.mjs](catalog.mjs). Jedes Lied braucht einen eindeutigen URL-Namen, einen Titel, mindestens ein Thema, den Text und einen Beleg für die verwendete Fassung. Übernimm Texte aus einem historischen Original oder einer nachweislich frei lizenzierten Fassung und gib die Quelle an. Trenne die Strophen durch Leerzeilen. Unter `aliases` lassen sich alternative Titel oder Schreibweisen für die Suche hinterlegen.

Mit Node.js 24 und `node build.mjs` werden die HTML-Seiten und die Suchdaten im A–Z-Verzeichnis neu erzeugt. Die Suche läuft im Browser und benötigt keine externen Dienste. Zum Prüfen kann ein statischer Webserver den Ordner `docs` ausliefern.

## GitHub Pages

Die erzeugten Dateien unter `docs/` gehören mit in den Commit. Unter **Settings → Pages** lässt sich **Deploy from a branch** mit `main` und `/docs` als Quelle auswählen. GitHub Pages liefert die Dateien direkt aus diesem Ordner aus.
