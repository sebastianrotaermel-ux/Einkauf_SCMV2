# Lernhelfer · Einkauf & Supply Chain Management

Ein einfacher, lokaler Lernhelfer (Quiz + Zusammenfassungen) für die Klausurvorbereitung.
Läuft komplett im Browser – keine Installation, kein Server nötig. Fortschritt und Leistung
werden lokal im Browser (`localStorage`) gespeichert.

## Funktionen

- **140 Fragen auf Bachelorniveau** in zwei Typen:
  - **93 Multiple-Choice-Fragen** – anwendungs-, abgrenzungs- und rechenorientiert (nicht durch
    bloße Intuition lösbar), mit ausführlicher Erläuterung.
  - **47 offene Erklärfragen** – kurze Freitextantwort, die per **Keyword-Toleranz** ausgewertet wird
    (bestanden / nicht bestanden). Synonyme werden erkannt; erkannte/fehlende Schlüsselbegriffe und
    eine **Musterantwort** werden angezeigt.
- **Übungsmodus:** Sofort-Feedback. Filterbar nach Thema/Unterthema und Status
  (alle, nur MC, nur offen, unbeantwortet, falsch beantwortet, markiert ★).
- **Prüfungsmodus:** wählbare Fragenzahl (10/20/30/alle), kein Feedback während der Prüfung,
  Auswertung am Ende mit Note, Trefferquote und Durchsicht aller falsch beantworteten Fragen.
- **Fragen überspringen:** in beiden Modi möglich (übersprungene Fragen kommen am Ende erneut).
- **Lesezeichen ★:** wichtige Fragen markieren und gezielt wiederholen.
- **Abbildungen/Graphen:** SVG-Diagramme in den Zusammenfassungen (Kraljic-Matrix, ABC-Pareto-Kurve,
  Bullwhip, EOQ-Kostenkurve, Push/Pull, SCOR, Theoriekarte, Principal-Agent, XYZ) sowie bei
  rechnerischen/visuellen Fragen.
- **Zusammenfassung:** kompakte Lerntexte zu allen Fokusthemen (mit Tabellen, Merksätzen, Diagrammen).
- **Statistik:** Trefferquote, Abdeckung und Leistung **pro Thema und pro Unterthema** – getrackt.
- **Fragen verwalten:** einzelne Fragen löschen und jederzeit wiederherstellen.
- **Tastatursteuerung:** `1`–`4` antworten · `Enter`/`→` weiter · `S` überspringen · `B` Lesezeichen.

## Themen & Fragenverteilung

| Bereich | Fragen (MC / offen) | Unterthemen |
|---|---|---|
| Grundlagen | 45 (30 / 15) | 6 Grundtheorien (Transaktionskosten-, Principal-Agent-, Resource-Based-View-, Resource-Dependence-, Netzwerk-/System-, Spieltheorie) + Wechselwirkungen |
| Einkauf | 50 (34 / 16) | ABC-Analyse, XYZ-Analyse, Kraljic-Portfolio, Supplier Relationship Management, Entscheidungsmethoden |
| Supply Chain Management | 45 (29 / 16) | Grundlagen, SCOR-Modell, Bullwhip-Effekt, Bestandsmanagement, Prozesse & Strategien |

> Hinweis: Risikomanagement und Verhandlung wurden im Bereich Einkauf bewusst weggelassen.

## Lokal starten

`index.html` einfach im Browser öffnen (Doppelklick). Fertig.

## Auf GitHub hochladen

1. Auf [github.com](https://github.com) ein neues Repository anlegen, z. B. `lernhelfer-scm`.
2. Den gesamten Ordner `Lernhelfer` hochladen (alle Dateien: `index.html`, `style.css`,
   `app.js`, `questions.js`, `summaries.js`, `README.md`).

   Per Git auf der Kommandozeile:
   ```bash
   git init
   git add .
   git commit -m "Lernhelfer Einkauf & SCM"
   git branch -M main
   git remote add origin https://github.com/<DEIN-NAME>/lernhelfer-scm.git
   git push -u origin main
   ```

## Online verfügbar machen (GitHub Pages)

1. Im Repository auf **Settings → Pages** gehen.
2. Unter **Build and deployment → Source** „Deploy from a branch“ wählen.
3. Branch `main` und Ordner `/ (root)` auswählen, **Save**.
4. Nach kurzer Zeit ist der Lernhelfer erreichbar unter:
   `https://<DEIN-NAME>.github.io/lernhelfer-scm/`

## Fragen ergänzen oder anpassen

Alle Fragen stehen in `questions.js`. Es gibt zwei Typen:

**Multiple Choice:**

```js
{ id:"e61", topic:"einkauf", sub:"ABC-Analyse",
  q:"Fragetext?",
  options:["Antwort A","Antwort B","Antwort C","Antwort D"],
  answer:2,                // Index der richtigen Antwort (0-basiert)
  explain:"Kurze Erläuterung." }
```

**Offene Frage (Keyword-Auswertung):**

```js
{ id:"oe61", topic:"einkauf", sub:"ABC-Analyse", type:"open",
  q:"Erkläre …",
  keywords:[ ["spezif"], ["hold-up","abhäng"], ["transaktionskost","absicher"] ],
  // jede innere Liste = eine Begriffsgruppe (Synonyme, als Substring geprüft, klein geschrieben)
  need:2,                  // so viele Gruppen müssen vorkommen → bestanden
  sample:"Musterantwort, die dem Lernenden angezeigt wird." }
```

- `topic` muss `grundlagen`, `einkauf` oder `scm` sein; `id` muss eindeutig sein.
- Optional bei beiden Typen: `fig:"<svg…>"` für eine Abbildung.
- Tipp für offene Fragen: kurze Wortstämme als Keywords nutzen (z. B. `"spezif"` trifft
  „spezifisch" und „Spezifität"). Synonyme in dieselbe Gruppe legen.
- Zusammenfassungen werden analog in `summaries.js` gepflegt.

## Fortschritt zurücksetzen

Unter **Statistik → „Gesamten Fortschritt zurücksetzen“**. Gelöschte Fragen bleiben dabei
gelöscht (separat unter „Fragen verwalten“ wiederherstellbar).
