/* ===========================================================
   Zusammenfassungen – Lernhelfer Einkauf & SCM
   Felder: id, group, title, html
   =========================================================== */

const SUMMARIES = [

/* ===================== GRUNDLAGEN ===================== */
{ id:"sum-theorien", group:"Grundlagen", title:"Die 6 Grundtheorien im Überblick",
  html:`
  <h2>Die sechs Grundtheorien</h2>
  <p>Die Theorien erklären aus unterschiedlichen Blickwinkeln, <strong>warum</strong> Unternehmen Beschaffungs- und Kooperationsentscheidungen so treffen, wie sie es tun. Sie sind <strong>komplementär</strong> – jede beleuchtet eine andere Facette derselben Realität.</p>
  <table>
    <tr><th>Theorie</th><th>Kernfrage</th><th>Kernbegriffe</th></tr>
    <tr><td>Transaktionskostentheorie</td><td>Make or Buy? Welche Koordinationsform?</td><td>Spezifität, Unsicherheit, Häufigkeit, Opportunismus</td></tr>
    <tr><td>Principal-Agent-Theorie</td><td>Wie Informationsasymmetrie & Zielkonflikte managen?</td><td>Adverse Selektion, Moral Hazard, Anreize</td></tr>
    <tr><td>Resource-Based View</td><td>Woraus entstehen Wettbewerbsvorteile?</td><td>VRIO, Kernkompetenz, interne Ressourcen</td></tr>
    <tr><td>Resource-Dependence-Theorie</td><td>Wie Abhängigkeit von außen steuern?</td><td>Abhängigkeit, Macht, Diversifikation</td></tr>
    <tr><td>Netzwerk-/Systemtheorie</td><td>Wie entsteht Wert in Beziehungen/Netzen?</td><td>Embeddedness, Rückkopplung, Supply Network</td></tr>
    <tr><td>Spieltheorie</td><td>Wie verhalten sich interdependente Akteure?</td><td>Nash-Gleichgewicht, Gefangenendilemma, Kooperation</td></tr>
  </table>
  <div class="callout"><strong>Prüfungstipp:</strong> Häufig wird nicht nur eine Theorie abgefragt, sondern ihr Zusammenspiel – siehe „Wechselwirkungen“.</div>`
},
{ id:"sum-tkt", group:"Grundlagen", title:"Transaktionskostentheorie",
  html:`
  <h2>Transaktionskostentheorie (TKT)</h2>
  <p>Begründet durch <strong>Coase</strong> (1937) und <strong>Williamson</strong>. Im Zentrum stehen die <strong>Kosten der Nutzung des Marktes</strong>: Such-/Informations-, Verhandlungs-, Abwicklungs- und Kontrollkosten – <em>nicht</em> die Produktionskosten.</p>
  <h3>Verhaltensannahmen</h3>
  <p>Begrenzte Rationalität (bounded rationality) und Opportunismus.</p>
  <h3>Einflussgrößen</h3>
  <p>Die Höhe der Transaktionskosten hängt ab von <strong>Faktor-/Asset-Spezifität</strong>, <strong>Unsicherheit</strong> und <strong>Häufigkeit</strong>.</p>
  <h3>Koordinationsformen (Governance)</h3>
  <table>
    <tr><th>Form</th><th>Wann vorteilhaft?</th></tr>
    <tr><td>Markt (Buy)</td><td>geringe Spezifität, geringe Unsicherheit</td></tr>
    <tr><td>Hybrid (Kooperation, langfr. Vertrag)</td><td>mittlere Spezifität/Unsicherheit</td></tr>
    <tr><td>Hierarchie (Make)</td><td>hohe Spezifität + hohe Unsicherheit</td></tr>
  </table>
  <div class="callout"><strong>Merksatz:</strong> Optimal ist die Koordinationsform, die <em>Produktions- + Transaktionskosten</em> zusammen minimiert. Hohe Spezifität ⇒ Hold-up-Gefahr ⇒ eher Make.</div>`
},
{ id:"sum-pat", group:"Grundlagen", title:"Principal-Agent-Theorie",
  html:`
  <h2>Principal-Agent-Theorie (PAT)</h2>
  <p>Teil der Neuen Institutionenökonomik. Untersucht <strong>Informationsasymmetrien</strong> und <strong>Zielkonflikte</strong> zwischen Auftraggeber (Principal) und Auftragnehmer (Agent).</p>
  <div class="diagram">
  <svg viewBox="0 0 480 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <line x1="60" y1="40" x2="420" y2="40" stroke="#9fb0c3" stroke-width="1.5"/>
    <polygon points="420,40 410,34 410,46" fill="#9fb0c3"/>
    <text x="240" y="25" fill="#e7edf5" font-size="11" text-anchor="middle">Zeitachse der Beziehung →</text>
    <line x1="170" y1="34" x2="170" y2="46" stroke="#9fb0c3"/>
    <text x="115" y="60" fill="#fbbf24" font-size="11" text-anchor="middle" font-weight="bold">vor Vertrag</text>
    <text x="300" y="60" fill="#4f9cf9" font-size="11" text-anchor="middle" font-weight="bold">nach Vertrag</text>
    <g font-size="11" text-anchor="middle">
      <rect x="40" y="80" width="150" height="100" rx="6" fill="#fbbf2422" stroke="#fbbf24"/>
      <text x="115" y="100" fill="#fbbf24" font-weight="bold">Hidden Characteristics</text>
      <text x="115" y="120" fill="#e7edf5">→ Adverse Selektion</text>
      <text x="115" y="150" fill="#9fb0c3">Gegenmittel:</text>
      <text x="115" y="165" fill="#34d399">Signaling · Screening</text>
      <rect x="210" y="80" width="120" height="100" rx="6" fill="#4f9cf922" stroke="#4f9cf9"/>
      <text x="270" y="100" fill="#4f9cf9" font-weight="bold">Hidden Action</text>
      <text x="270" y="120" fill="#e7edf5">→ Moral Hazard</text>
      <text x="270" y="150" fill="#9fb0c3">Gegenmittel:</text>
      <text x="270" y="165" fill="#34d399">Monitoring · Anreize</text>
      <rect x="350" y="80" width="100" height="100" rx="6" fill="#f8717122" stroke="#f87171"/>
      <text x="400" y="100" fill="#f87171" font-weight="bold">Hidden Intention</text>
      <text x="400" y="120" fill="#e7edf5">→ Hold-up</text>
      <text x="400" y="150" fill="#9fb0c3">Gegenmittel:</text>
      <text x="400" y="165" fill="#34d399">Verträge · Bindung</text>
    </g>
  </svg>
  <div class="cap">Abb.: Die drei Informationsprobleme der Principal-Agent-Theorie</div>
  </div>
  <h3>Drei Problemtypen</h3>
  <table>
    <tr><th>Problem</th><th>Zeitpunkt</th><th>Folge</th><th>Gegenmaßnahme</th></tr>
    <tr><td>Hidden Characteristics</td><td>vor Vertrag</td><td>Adverse Selektion</td><td>Signaling, Screening</td></tr>
    <tr><td>Hidden Action / Information</td><td>nach Vertrag</td><td>Moral Hazard</td><td>Monitoring, Anreize</td></tr>
    <tr><td>Hidden Intention</td><td>nach Investition</td><td>Hold-up</td><td>Verträge, Reputation, Bindung</td></tr>
  </table>
  <h3>Agency-Kosten</h3>
  <p>Überwachungskosten (Principal) + Signalisierungs-/Bindungskosten (Agent) + Residualverlust.</p>
  <div class="callout"><strong>Brücke zur TKT:</strong> Beide gehören zur Neuen Institutionenökonomik und teilen Opportunismus-Annahmen. <strong>Signaling</strong> = informierte Seite handelt; <strong>Screening</strong> = uninformierte Seite handelt.</div>`
},
{ id:"sum-rbv", group:"Grundlagen", title:"Resource-Based View",
  html:`
  <h2>Resource-Based View (RBV)</h2>
  <p>Prägend: <strong>Jay Barney</strong> (1991). Wettbewerbsvorteile entstehen aus <strong>unternehmensinternen Ressourcen und Fähigkeiten</strong> (nicht primär aus der Marktstruktur wie bei Porter).</p>
  <h3>VRIO-Prüfung</h3>
  <table>
    <tr><th>Kriterium</th><th>Frage</th></tr>
    <tr><td><strong>V</strong>aluable</td><td>Schafft die Ressource Wert / nutzt Chancen?</td></tr>
    <tr><td><strong>R</strong>are</td><td>Ist sie selten?</td></tr>
    <tr><td><strong>I</strong>nimitable</td><td>Ist sie schwer imitier-/substituierbar?</td></tr>
    <tr><td><strong>O</strong>rganized</td><td>Ist das Unternehmen organisiert, sie zu nutzen?</td></tr>
  </table>
  <p>Erst wenn alle vier erfüllt sind, entsteht ein <em>nachhaltiger</em> Wettbewerbsvorteil. <strong>Kernkompetenzen</strong> (Prahalad & Hamel) sind ein verwandtes Konzept.</p>
  <div class="callout"><strong>Bezug Einkauf:</strong> Der Einkauf sichert Zugang zu wertvollen Ressourcen. Kernkompetenzen tendenziell intern halten (Make), Randaktivitäten auslagern (Buy).</div>`
},
{ id:"sum-rdt", group:"Grundlagen", title:"Resource-Dependence-Theorie",
  html:`
  <h2>Resource-Dependence-Theorie (RDT)</h2>
  <p>Begründet von <strong>Pfeffer & Salancik</strong> (1978). Unternehmen sind von <strong>externen Ressourcen</strong> abhängig und versuchen, diese Abhängigkeit und Unsicherheit zu reduzieren.</p>
  <h3>Stärke der Abhängigkeit</h3>
  <p>steigt mit (1) <strong>Wichtigkeit</strong> der Ressource, (2) <strong>Verfügungsgewalt</strong> des Partners darüber und (3) <strong>Konzentration</strong> der Quellen (wenige Alternativen).</p>
  <h3>Strategien zur Abhängigkeitsreduktion</h3>
  <p>Vertikale Integration, Diversifikation, Allianzen/Joint Ventures, Fusionen, Multiple Sourcing.</p>
  <div class="callout"><strong>RBV vs. RDT:</strong> RBV blickt nach <em>innen</em> (eigene Ressourcen als Vorteil), RDT nach <em>außen</em> (Abhängigkeit von fremden Ressourcen). Single Sourcing erhöht aus RDT-Sicht das Risiko.</div>`
},
{ id:"sum-netz", group:"Grundlagen", title:"Netzwerk- & Systemtheorie",
  html:`
  <h2>Netzwerk- und Systemtheorie</h2>
  <p>Wert entsteht in <strong>Beziehungsnetzwerken</strong>, nicht in isolierten Unternehmen. Reale Lieferbeziehungen sind <strong>Netzwerke</strong> (mehrstufig, vernetzt), keine linearen Ketten.</p>
  <h3>Wichtige Begriffe</h3>
  <p><strong>Embeddedness</strong> (Granovetter): Wirtschaftliches Handeln ist in soziale Beziehungen eingebettet – Vertrauen und Kooperation zählen. <strong>Systemdenken:</strong> ganzheitliche Sicht mit Rückkopplungen (Feedback), Wechselwirkungen und emergenten Effekten.</p>
  <h3>Relational vs. transaktional</h3>
  <p>Relationale Beziehungen sind langfristig und vertrauensbasiert; transaktionale beschränken sich auf Einzelaustausche.</p>
  <div class="callout"><strong>Bezug SCM:</strong> Der Bullwhip-Effekt ist ein typisches systemdynamisches Phänomen (Rückkopplung + Verzögerung).</div>`
},
{ id:"sum-spiel", group:"Grundlagen", title:"Spieltheorie",
  html:`
  <h2>Spieltheorie</h2>
  <p>Analysiert <strong>strategische Interaktion</strong>: Das Ergebnis jedes Akteurs hängt von den Entscheidungen der anderen ab.</p>
  <h3>Zentrale Konzepte</h3>
  <ul>
    <li><strong>Nash-Gleichgewicht:</strong> Strategiekombination, von der kein Spieler einseitig abweichen will.</li>
    <li><strong>Dominante Strategie:</strong> beste Wahl unabhängig vom Verhalten der anderen.</li>
    <li><strong>Gefangenendilemma:</strong> individuell rationales Verhalten führt zu kollektiv schlechterem Ergebnis.</li>
    <li><strong>Wiederholte Spiele:</strong> Reputation und Strategien wie Tit-for-Tat ermöglichen Kooperation.</li>
  </ul>
  <div class="callout"><strong>Bezug Einkauf:</strong> Verhandlungen, Ausschreibungen/Auktionen und die Wahl zwischen Kooperation und Wettbewerb sind spieltheoretische Situationen. Ziel oft: Win-Win (Positivsummenspiel).</div>`
},
{ id:"sum-wechsel", group:"Grundlagen", title:"Wechselwirkungen der Theorien",
  html:`
  <h2>Wie die Theorien zusammenwirken</h2>
  <p>Keine Theorie erklärt reale Einkaufsentscheidungen allein – sie greifen ineinander.</p>
  <div class="diagram">
  <svg viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <!-- Verbindungen -->
    <line x1="120" y1="70" x2="360" y2="70" stroke="#2e3b4e" stroke-width="1.5"/>
    <line x1="120" y1="170" x2="360" y2="170" stroke="#2e3b4e" stroke-width="1.5"/>
    <line x1="120" y1="70" x2="120" y2="170" stroke="#2e3b4e" stroke-width="1.5"/>
    <line x1="360" y1="70" x2="360" y2="170" stroke="#2e3b4e" stroke-width="1.5"/>
    <line x1="240" y1="170" x2="120" y2="270" stroke="#2e3b4e" stroke-width="1.5"/>
    <line x1="240" y1="170" x2="360" y2="270" stroke="#2e3b4e" stroke-width="1.5"/>
    <line x1="120" y1="170" x2="240" y2="270" stroke="#2e3b4e" stroke-width="1" stroke-dasharray="3 3"/>
    <!-- Knoten -->
    <g font-size="11" text-anchor="middle">
      <circle cx="120" cy="70" r="40" fill="#4f9cf933" stroke="#4f9cf9"/><text x="120" y="66" fill="#e7edf5">Transakt.-</text><text x="120" y="80" fill="#e7edf5">kosten</text>
      <circle cx="360" cy="70" r="40" fill="#4f9cf933" stroke="#4f9cf9"/><text x="360" y="66" fill="#e7edf5">Principal-</text><text x="360" y="80" fill="#e7edf5">Agent</text>
      <circle cx="120" cy="170" r="40" fill="#34d39933" stroke="#34d399"/><text x="120" y="174" fill="#e7edf5">RBV</text>
      <circle cx="360" cy="170" r="40" fill="#34d39933" stroke="#34d399"/><text x="360" y="174" fill="#e7edf5">RDT</text>
      <circle cx="120" cy="270" r="40" fill="#fbbf2433" stroke="#fbbf24"/><text x="120" y="266" fill="#e7edf5">Netzwerk/</text><text x="120" y="280" fill="#e7edf5">System</text>
      <circle cx="360" cy="270" r="40" fill="#fbbf2433" stroke="#fbbf24"/><text x="360" y="274" fill="#e7edf5">Spiel-</text><text x="360" y="288" fill="#e7edf5"></text>
      <text x="360" y="274" fill="#e7edf5">Spieltheorie</text>
      <circle cx="240" cy="170" r="34" fill="#f8717122" stroke="#f87171"/><text x="240" y="167" fill="#e7edf5">Einkaufs-</text><text x="240" y="181" fill="#e7edf5">entscheid.</text>
    </g>
  </svg>
  <div class="cap">Abb.: Die sechs Theorien beleuchten gemeinsam jede reale Einkaufsentscheidung</div>
  </div>
  <table>
    <tr><th>Zusammenhang</th><th>Aussage</th></tr>
    <tr><td>TKT ↔ PAT</td><td>Beide aus der Neuen Institutionenökonomik; Opportunismus & Informationsasymmetrie.</td></tr>
    <tr><td>RBV ↔ RDT</td><td>Innen- vs. Außensicht auf Ressourcen – ergänzen sich.</td></tr>
    <tr><td>PAT ↔ Spieltheorie</td><td>Anreize & strategisches Verhalten unter Zielkonflikten.</td></tr>
    <tr><td>TKT + RDT + Netzwerk</td><td>Begründen gemeinsam partnerschaftliche Führung strategischer Lieferanten.</td></tr>
    <tr><td>RBV ↔ Make-or-Buy</td><td>Kernkompetenzen intern (Make), Randaktivitäten extern (Buy).</td></tr>
    <tr><td>TKT ↔ Netzwerk</td><td>Spannungsfeld: vertragliche Absicherung vs. Vertrauen/Kooperation.</td></tr>
  </table>
  <div class="callout"><strong>Kernbotschaft:</strong> Die sechs Theorien sind komplementär: Kosten (TKT), Information/Anreize (PAT), interne Ressourcen (RBV), externe Abhängigkeit (RDT), Beziehungen (Netzwerk), Interaktion (Spieltheorie).</div>`
},

/* ===================== EINKAUF ===================== */
{ id:"sum-abc", group:"Einkauf", title:"ABC-Analyse",
  html:`
  <h2>ABC-Analyse</h2>
  <p>Klassifikation von Objekten nach ihrem <strong>wertmäßigen Anteil</strong> (Menge × Preis) – basiert auf dem <strong>Pareto-Prinzip (80/20)</strong>.</p>
  <div class="diagram">
  <svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <line x1="60" y1="20" x2="60" y2="260" stroke="#9fb0c3" stroke-width="1.5"/>
    <line x1="60" y1="260" x2="440" y2="260" stroke="#9fb0c3" stroke-width="1.5"/>
    <!-- Klassenbereiche -->
    <rect x="60" y="20" width="76" height="240" fill="#4f9cf922"/>
    <rect x="136" y="20" width="114" height="240" fill="#fbbf2422"/>
    <rect x="250" y="20" width="190" height="240" fill="#9fb0c322"/>
    <text x="98" y="278" fill="#4f9cf9" font-size="12" text-anchor="middle" font-weight="bold">A</text>
    <text x="193" y="278" fill="#fbbf24" font-size="12" text-anchor="middle" font-weight="bold">B</text>
    <text x="345" y="278" fill="#9fb0c3" font-size="12" text-anchor="middle" font-weight="bold">C</text>
    <!-- Lorenzkurve: steil dann flach -->
    <path d="M60,260 Q90,70 136,52 Q200,30 250,28 L440,24" fill="none" stroke="#34d399" stroke-width="2.5"/>
    <!-- 80%-Linie -->
    <line x1="60" y1="68" x2="136" y2="68" stroke="#f87171" stroke-width="1" stroke-dasharray="4 3"/>
    <text x="35" y="72" fill="#f87171" font-size="10" text-anchor="middle">80%</text>
    <text x="250" y="300" fill="#e7edf5" font-size="12" text-anchor="middle">kumulierter Mengen-/Positionsanteil →</text>
    <text x="18" y="140" fill="#e7edf5" font-size="12" text-anchor="middle" transform="rotate(-90 18 140)">kum. Wertanteil →</text>
  </svg>
  <div class="cap">Abb.: Konzentrationskurve (Lorenzkurve) – wenige A-Teile binden ca. 80 % des Werts</div>
  </div>
  <table>
    <tr><th>Klasse</th><th>Wertanteil (ca.)</th><th>Positionsanteil (ca.)</th><th>Strategie</th></tr>
    <tr><td>A</td><td>80 %</td><td>20 %</td><td>intensive Steuerung, Verhandlung, geringe Bestände</td></tr>
    <tr><td>B</td><td>15 %</td><td>30 %</td><td>moderate Aufmerksamkeit</td></tr>
    <tr><td>C</td><td>5 %</td><td>50 %</td><td>vereinfachte/automatisierte Beschaffung, Bündelung</td></tr>
  </table>
  <h3>Vorgehen</h3>
  <p>Jahreswert je Position berechnen → absteigend sortieren → kumulieren → Klassengrenzen (Faustwerte, individuell anpassbar) setzen.</p>
  <div class="callout"><strong>Grenze:</strong> Die ABC-Analyse betrachtet nur den Wert, nicht die Vorhersagbarkeit. Deshalb mit der XYZ-Analyse kombinieren.</div>`
},
{ id:"sum-xyz", group:"Einkauf", title:"XYZ-Analyse & ABC/XYZ-Matrix",
  html:`
  <h2>XYZ-Analyse</h2>
  <p>Klassifikation nach <strong>Vorhersagbarkeit / Bedarfsschwankung</strong>, gemessen über den <strong>Variationskoeffizienten</strong> (Standardabweichung / Mittelwert).</p>
  <div class="diagram">
  <svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <line x1="50" y1="20" x2="50" y2="190" stroke="#9fb0c3" stroke-width="1.2"/>
    <line x1="50" y1="190" x2="450" y2="190" stroke="#9fb0c3" stroke-width="1.2"/>
    <!-- X: konstant -->
    <path d="M55,70 L155,68 L155,72 L255,69 L355,71 L445,70" fill="none" stroke="#34d399" stroke-width="2"/>
    <text x="250" y="58" fill="#34d399" font-size="11">X – konstant (gut planbar)</text>
    <!-- Y: trend/saison -->
    <path d="M55,150 Q105,110 155,150 Q205,110 255,150 Q305,110 355,150 Q405,110 445,150" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <text x="250" y="135" fill="#fbbf24" font-size="11">Y – Trend/Saison</text>
    <!-- Z: chaotisch -->
    <path d="M55,178 L95,150 L120,185 L160,155 L200,182 L240,148 L280,184 L320,152 L360,180 L400,150 L445,182" fill="none" stroke="#f87171" stroke-width="2"/>
    <text x="250" y="215" fill="#f87171" font-size="11">Z – unregelmäßig (Variationskoeffizient hoch)</text>
    <text x="20" y="105" fill="#e7edf5" font-size="11" text-anchor="middle" transform="rotate(-90 20 105)">Bedarf</text>
    <text x="450" y="205" fill="#9fb0c3" font-size="10" text-anchor="end">Zeit →</text>
  </svg>
  <div class="cap">Abb.: Typische Bedarfsverläufe der Klassen X, Y und Z</div>
  </div>
  <table>
    <tr><th>Klasse</th><th>Bedarf</th><th>Strategie</th></tr>
    <tr><td>X</td><td>konstant, gut planbar (niedriger VK)</td><td>JIT / fertigungssynchron, geringe Bestände</td></tr>
    <tr><td>Y</td><td>Trend/saisonal, mittlere Schwankung</td><td>Prognose + Puffer</td></tr>
    <tr><td>Z</td><td>unregelmäßig, schwer planbar (hoher VK)</td><td>Sicherheitsbestand oder fallweise Beschaffung</td></tr>
  </table>
  <h3>Kombinierte ABC/XYZ-Matrix</h3>
  <table>
    <tr><th></th><th>X (planbar)</th><th>Y</th><th>Z (unsicher)</th></tr>
    <tr><td><strong>A</strong> (hoher Wert)</td><td>AX: JIT, enge Steuerung</td><td>AY: Prognose + Puffer</td><td>AZ: kritisch, absichern</td></tr>
    <tr><td><strong>C</strong> (niedriger Wert)</td><td>CX: automatisieren</td><td>CY</td><td>CZ: günstige Vorratshaltung</td></tr>
  </table>
  <div class="callout"><strong>Idee:</strong> ABC liefert die Wertdimension, XYZ die Planbarkeit. Erst zusammen ergeben sich differenzierte Beschaffungsstrategien.</div>`
},
{ id:"sum-kraljic", group:"Einkauf", title:"Kraljic-Portfolio",
  html:`
  <h2>Kraljic-Portfolio</h2>
  <p>Peter Kraljic (1983). Zwei Dimensionen: <strong>Versorgungsrisiko</strong> (Beschaffungsrisiko) und <strong>Ergebnis-/Gewinneinfluss</strong>.</p>
  <div class="diagram">
  <svg viewBox="0 0 480 380" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <line x1="70" y1="20" x2="70" y2="330" stroke="#9fb0c3" stroke-width="1.5"/>
    <line x1="70" y1="330" x2="450" y2="330" stroke="#9fb0c3" stroke-width="1.5"/>
    <line x1="260" y1="20" x2="260" y2="330" stroke="#2e3b4e" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="70" y1="175" x2="450" y2="175" stroke="#2e3b4e" stroke-width="1" stroke-dasharray="4 4"/>
    <rect x="72" y="22" width="186" height="151" fill="#1f6feb22"/>
    <rect x="260" y="22" width="188" height="151" fill="#34d39922"/>
    <rect x="72" y="177" width="186" height="151" fill="#9fb0c322"/>
    <rect x="260" y="177" width="188" height="151" fill="#f8717122"/>
    <text x="165" y="90" fill="#4f9cf9" font-size="14" font-weight="bold" text-anchor="middle">Hebelprodukte</text>
    <text x="165" y="108" fill="#9fb0c3" font-size="11" text-anchor="middle">Wettbewerb · Bündelung</text>
    <text x="354" y="90" fill="#34d399" font-size="14" font-weight="bold" text-anchor="middle">Strategische Prod.</text>
    <text x="354" y="108" fill="#9fb0c3" font-size="11" text-anchor="middle">Partnerschaft</text>
    <text x="165" y="245" fill="#9fb0c3" font-size="14" font-weight="bold" text-anchor="middle">Standardprodukte</text>
    <text x="165" y="263" fill="#9fb0c3" font-size="11" text-anchor="middle">Effizienz · Automatis.</text>
    <text x="354" y="245" fill="#f87171" font-size="14" font-weight="bold" text-anchor="middle">Engpassprodukte</text>
    <text x="354" y="263" fill="#9fb0c3" font-size="11" text-anchor="middle">Versorgung sichern</text>
    <text x="260" y="360" fill="#e7edf5" font-size="12" text-anchor="middle">Versorgungsrisiko  →</text>
    <text x="20" y="175" fill="#e7edf5" font-size="12" text-anchor="middle" transform="rotate(-90 20 175)">Ergebniseinfluss  →</text>
    <text x="120" y="348" fill="#9fb0c3" font-size="10" text-anchor="middle">niedrig</text>
    <text x="400" y="348" fill="#9fb0c3" font-size="10" text-anchor="middle">hoch</text>
  </svg>
  <div class="cap">Abb.: Vier Quadranten des Kraljic-Portfolios mit Normstrategien</div>
  </div>
  <table>
    <tr><th></th><th>Niedriges Versorgungsrisiko</th><th>Hohes Versorgungsrisiko</th></tr>
    <tr><td><strong>Hoher Ergebniseinfluss</strong></td><td><strong>Hebelprodukte</strong><br/>Einkaufsmacht nutzen, Wettbewerb, Ausschreibungen, Bündelung</td><td><strong>Strategische Produkte</strong><br/>langfristige Partnerschaft, gemeinsame Wertschöpfung</td></tr>
    <tr><td><strong>Niedriger Ergebniseinfluss</strong></td><td><strong>Unkritische/Standardprodukte</strong><br/>Effizienz, Automatisierung, E-Procurement</td><td><strong>Engpassprodukte</strong><br/>Versorgung sichern: Sicherheitsbestand, Zweitquellen, Verträge</td></tr>
  </table>
  <p><strong>Versorgungsrisiko ↑</strong> bei: wenigen Lieferanten, Knappheit, Spezifität, Komplexität, instabilen Märkten.</p>
  <div class="callout"><strong>Verbindung SRM:</strong> Der Quadrant bestimmt die Lieferanten-/Beziehungsstrategie – Partnerschaft (strategisch), Wettbewerb (Hebel), Absicherung (Engpass), Effizienz (Standard).</div>`
},
{ id:"sum-srm", group:"Einkauf", title:"Supplier Relationship Management",
  html:`
  <h2>Supplier Relationship Management (SRM)</h2>
  <p>Die systematische <strong>Gestaltung, Steuerung und Entwicklung</strong> von Lieferantenbeziehungen mit dem Ziel gemeinsamer Wertschöpfung.</p>
  <h3>Bausteine</h3>
  <ul>
    <li><strong>Segmentierung</strong> (z.B. via Kraljic): differenzierte Betreuung je Bedeutung.</li>
    <li><strong>Lieferantenbewertung:</strong> Qualität, Liefertreue, Kosten, Service, Innovation.</li>
    <li><strong>Lieferantenentwicklung:</strong> gezielte Maßnahmen zur Leistungssteigerung.</li>
    <li><strong>Beziehungstyp:</strong> transaktional (kurzfristig, preisgetrieben) vs. relational (langfristig, vertrauensbasiert).</li>
  </ul>
  <h3>Weitere Konzepte</h3>
  <p><strong>TCO (Total Cost of Ownership):</strong> alle Kosten über den Lebenszyklus statt nur Einkaufspreis. <strong>Sourcing:</strong> Single (tiefe Beziehung, höhere Abhängigkeit) vs. Multiple (Risikostreuung, schwächere Bindung).</p>
  <div class="callout"><strong>Theoriebezug:</strong> Strategische Partnerschaften lassen sich mit TKT (Spezifität), RDT (Abhängigkeit) und Netzwerktheorie (Wert in Beziehungen) begründen.</div>`
},
{ id:"sum-entscheid", group:"Einkauf", title:"Entscheidungsmethoden",
  html:`
  <h2>Entscheidungsmethoden im Einkauf</h2>
  <h3>Make-or-Buy</h3>
  <p>Eigenfertigung vs. Fremdbezug – nach Kosten <em>und</em> strategischen Aspekten (Kernkompetenz, Abhängigkeit).</p>
  <h3>Break-Even-Analyse</h3>
  <p>Break-Even-Menge = Fixkosten / (Preis − variable Stückkosten). Bei Make-or-Buy: Eigenfertigung lohnt ab einer kritischen Menge (hohe Fixkosten, niedrige variable Kosten).</p>
  <h3>Investitionsrechnung</h3>
  <table>
    <tr><th>Statisch</th><th>Dynamisch (mit Zeitwert)</th></tr>
    <tr><td>Kostenvergleich, Gewinnvergleich, Rentabilität, Amortisation</td><td>Kapitalwert (NPV), interner Zinsfuß</td></tr>
  </table>
  <p>Positiver <strong>Kapitalwert</strong> ⇒ Investition vorteilhaft (Barwert der Rückflüsse &gt; Auszahlung).</p>
  <h3>Nutzwertanalyse (Scoring)</h3>
  <p>Mehrkriterielle, auch qualitative Entscheidungen: je Kriterium Bewertung × Gewicht = Teilnutzen; Summe = Gesamtnutzwert. Ideal für Lieferantenauswahl. <em>Nachteil:</em> Gewichtung/Bewertung sind subjektiv.</p>
  <div class="callout"><strong>Faustregel:</strong> Analyseaufwand an die Bedeutung anpassen – aufwändige Verfahren für A-/strategische Teile, einfache Regeln für C-/Standardteile.</div>`
},

/* ===================== SCM ===================== */
{ id:"sum-scm-basics", group:"Supply Chain Management", title:"SCM-Grundlagen",
  html:`
  <h2>Supply Chain Management – Grundlagen</h2>
  <p>SCM ist die <strong>unternehmensübergreifende Integration</strong> von <strong>Material-, Informations- und Finanzflüssen</strong> entlang der Wertschöpfungskette – vom Lieferanten bis zum Endkunden (<strong>End-to-End</strong>).</p>
  <h3>SCM vs. Logistik</h3>
  <p>Logistik (Transport, Lager, Umschlag) ist Teil des SCM. SCM ist breiter: strategische Koordination ganzer Netzwerke und Beziehungen.</p>
  <h3>Zielkonflikt</h3>
  <p>Hoher <strong>Servicegrad/Lieferfähigkeit</strong> ↔ niedrige <strong>Kosten/Bestände</strong>. SCM sucht das wirtschaftliche Optimum über die gesamte Kette (nicht nur lokal).</p>
  <div class="callout"><strong>Hebel:</strong> Informationsaustausch (echte Nachfrage-/Bestandsdaten) senkt Unsicherheit und Effekte wie den Bullwhip-Effekt.</div>`
},
{ id:"sum-scor", group:"Supply Chain Management", title:"SCOR-Modell",
  html:`
  <h2>SCOR-Modell</h2>
  <p><strong>Supply Chain Operations Reference</strong> – ein Referenzmodell zur einheitlichen Beschreibung, Messung und Verbesserung von Lieferketten.</p>
  <div class="diagram">
  <svg viewBox="0 0 480 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect x="40" y="20" width="400" height="30" rx="5" fill="#4f9cf933" stroke="#4f9cf9"/>
    <text x="240" y="40" fill="#4f9cf9" font-size="13" text-anchor="middle" font-weight="bold">PLAN</text>
    <g font-size="12" text-anchor="middle">
      <rect x="40" y="70" width="92" height="40" rx="5" fill="#34d39933" stroke="#34d399"/><text x="86" y="95" fill="#e7edf5">Source</text>
      <rect x="142" y="70" width="92" height="40" rx="5" fill="#34d39933" stroke="#34d399"/><text x="188" y="95" fill="#e7edf5">Make</text>
      <rect x="244" y="70" width="92" height="40" rx="5" fill="#34d39933" stroke="#34d399"/><text x="290" y="95" fill="#e7edf5">Deliver</text>
      <rect x="346" y="70" width="94" height="40" rx="5" fill="#f8717133" stroke="#f87171"/><text x="393" y="95" fill="#e7edf5">Return</text>
    </g>
    <rect x="40" y="125" width="400" height="26" rx="5" fill="#9fb0c322" stroke="#9fb0c3"/>
    <text x="240" y="142" fill="#9fb0c3" font-size="12" text-anchor="middle">Enable (Regeln · Daten · Performance · Compliance)</text>
    <polygon points="138,90 130,85 130,95" fill="#9fb0c3"/><polygon points="240,90 232,85 232,95" fill="#9fb0c3"/><polygon points="342,90 334,85 334,95" fill="#9fb0c3"/>
  </svg>
  <div class="cap">Abb.: SCOR-Kernprozesse Plan · Source · Make · Deliver · Return (+ Enable)</div>
  </div>
  <table>
    <tr><th>Prozess</th><th>Inhalt</th></tr>
    <tr><td><strong>Plan</strong></td><td>Planung von Angebot & Nachfrage</td></tr>
    <tr><td><strong>Source</strong></td><td>Beschaffung von Gütern/Dienstleistungen</td></tr>
    <tr><td><strong>Make</strong></td><td>Produktion/Herstellung</td></tr>
    <tr><td><strong>Deliver</strong></td><td>Auslieferung, Auftragsabwicklung</td></tr>
    <tr><td><strong>Return</strong></td><td>Rückführung (Reklamation, Recycling)</td></tr>
    <tr><td><em>Enable</em></td><td>unterstützend: Regeln, Stammdaten, Performance, Compliance</td></tr>
  </table>
  <p>SCOR ist <strong>hierarchisch</strong> (Prozesstypen → Konfiguration → Prozesselemente → Implementierung) und liefert standardisierte <strong>Kennzahlen & Best Practices</strong> für Benchmarking.</p>`
},
{ id:"sum-bullwhip", group:"Supply Chain Management", title:"Bullwhip-Effekt",
  html:`
  <h2>Bullwhip-Effekt</h2>
  <p>Kleine Nachfrageschwankungen beim Endkunden <strong>schaukeln sich stromaufwärts</strong> immer stärker auf – die Bestellschwankungen werden Richtung Lieferant größer.</p>
  <div class="diagram">
  <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <line x1="40" y1="150" x2="450" y2="150" stroke="#2e3b4e" stroke-width="1"/>
    <!-- Endkunde: kleine Welle -->
    <path d="M40,150 q15,-12 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="#34d399" stroke-width="2"/>
    <!-- Einzelhandel größer -->
    <path d="M40,150 q15,-26 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="#4f9cf9" stroke-width="2" opacity="0.85"/>
    <!-- Großhandel -->
    <path d="M40,150 q15,-46 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="#fbbf24" stroke-width="2" opacity="0.85"/>
    <!-- Hersteller riesig -->
    <path d="M40,150 q15,-72 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="#f87171" stroke-width="2.5"/>
    <text x="455" y="150" fill="#9fb0c3" font-size="10">Zeit</text>
    <rect x="60" y="250" width="12" height="12" fill="#34d399"/><text x="78" y="260" fill="#e7edf5" font-size="11">Endkunde</text>
    <rect x="160" y="250" width="12" height="12" fill="#4f9cf9"/><text x="178" y="260" fill="#e7edf5" font-size="11">Handel</text>
    <rect x="250" y="250" width="12" height="12" fill="#fbbf24"/><text x="268" y="260" fill="#e7edf5" font-size="11">Großhandel</text>
    <rect x="360" y="250" width="12" height="12" fill="#f87171"/><text x="378" y="260" fill="#e7edf5" font-size="11">Hersteller</text>
    <text x="240" y="30" fill="#e7edf5" font-size="12" text-anchor="middle">Bestellschwankung nimmt stromaufwärts zu</text>
  </svg>
  <div class="cap">Abb.: Aufschaukelung der Bestellmengen je weiter stromaufwärts in der Kette</div>
  </div>
  <h3>Ursachen (Lee et al.)</h3>
  <ul>
    <li>Lokale Nachfrageprognosen (Forecast-Updating)</li>
    <li>Bestellbündelung (Order Batching)</li>
    <li>Preisschwankungen / Sonderaktionen</li>
    <li>Mengenrationierung & Shortage Gaming</li>
  </ul>
  <h3>Gegenmaßnahmen</h3>
  <p>Informationsaustausch (POS-/Nachfragedaten teilen), <strong>VMI</strong> (Vendor-Managed Inventory), kleinere/häufigere Lose, stabile Preise (EDLP), gemeinsame Planung (CPFR).</p>
  <div class="callout"><strong>Theoriebezug:</strong> Klassisches systemdynamisches Phänomen – Rückkopplung + Zeitverzögerung (Netzwerk-/Systemtheorie).</div>`
},
{ id:"sum-bestand", group:"Supply Chain Management", title:"Bestandsmanagement",
  html:`
  <h2>Bestandsmanagement</h2>
  <div class="diagram">
  <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <line x1="60" y1="20" x2="60" y2="260" stroke="#9fb0c3" stroke-width="1.5"/>
    <line x1="60" y1="260" x2="450" y2="260" stroke="#9fb0c3" stroke-width="1.5"/>
    <!-- Gesamtkosten (U-Kurve) -->
    <path d="M75,70 Q160,250 230,150 Q300,90 440,55" fill="none" stroke="#34d399" stroke-width="2.5"/>
    <!-- Lagerkosten (steigend) -->
    <line x1="60" y1="255" x2="440" y2="60" stroke="#4f9cf9" stroke-width="2" stroke-dasharray="5 4"/>
    <!-- Bestellkosten (fallend) -->
    <path d="M75,60 Q140,230 440,250" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4"/>
    <!-- Optimum -->
    <line x1="218" y1="20" x2="218" y2="260" stroke="#f87171" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="218" y="280" fill="#f87171" font-size="11" text-anchor="middle">optimale Menge</text>
    <text x="370" y="50" fill="#4f9cf9" font-size="11">Lagerkosten</text>
    <text x="330" y="245" fill="#fbbf24" font-size="11">Bestellkosten</text>
    <text x="300" y="80" fill="#34d399" font-size="11" font-weight="bold">Gesamtkosten</text>
    <text x="250" y="298" fill="#e7edf5" font-size="11" text-anchor="middle">Bestellmenge →</text>
    <text x="20" y="140" fill="#e7edf5" font-size="11" text-anchor="middle" transform="rotate(-90 20 140)">Kosten →</text>
  </svg>
  <div class="cap">Abb.: Optimale Bestellmenge (Andler/EOQ) im Minimum der Gesamtkosten</div>
  </div>
  <h3>Wichtige Größen</h3>
  <ul>
    <li><strong>Sicherheitsbestand:</strong> Puffer gegen Bedarfs- und Lieferzeitschwankungen; steigt mit Unsicherheit und gefordertem Servicegrad.</li>
    <li><strong>Meldebestand (Bestellpunkt):</strong> löst Bestellung aus; deckt Bedarf während der Wiederbeschaffungszeit + Sicherheitsbestand.</li>
    <li><strong>Optimale Bestellmenge (Andler/EOQ):</strong> minimiert Bestell- + Lagerhaltungskosten.</li>
    <li><strong>Lagerumschlag:</strong> Verbrauch / Ø-Bestand; hoch = geringe Kapitalbindung.</li>
  </ul>
  <h3>Zielkonflikt</h3>
  <p>Lieferbereitschaft/Servicegrad ↔ Kapitalbindung/Lagerkosten. Sehr hohe Servicegrade treiben den Sicherheitsbestand überproportional.</p>
  <div class="callout"><strong>JIT:</strong> bedarfssynchrone Anlieferung minimiert Bestände – verlangt aber hohe Zuverlässigkeit und gut planbaren Bedarf (X-Güter).</div>`
},
{ id:"sum-scm-strat", group:"Supply Chain Management", title:"Prozesse & Strategien",
  html:`
  <h2>SCM-Prozesse & Strategien</h2>
  <div class="diagram">
  <svg viewBox="0 0 480 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect x="40" y="70" width="200" height="44" fill="#4f9cf933" stroke="#4f9cf9" stroke-width="1.5"/>
    <rect x="240" y="70" width="200" height="44" fill="#34d39933" stroke="#34d399" stroke-width="1.5"/>
    <text x="140" y="60" fill="#4f9cf9" font-size="13" text-anchor="middle" font-weight="bold">PUSH (Prognose)</text>
    <text x="140" y="97" fill="#e7edf5" font-size="11" text-anchor="middle">Beschaffung · Produktion auf Lager</text>
    <text x="340" y="60" fill="#34d399" font-size="13" text-anchor="middle" font-weight="bold">PULL (Kundenauftrag)</text>
    <text x="340" y="97" fill="#e7edf5" font-size="11" text-anchor="middle">Montage · Lieferung auf Auftrag</text>
    <!-- Entkopplungspunkt -->
    <circle cx="240" cy="92" r="9" fill="#fbbf24"/>
    <line x1="240" y1="40" x2="240" y2="140" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="240" y="160" fill="#fbbf24" font-size="11" text-anchor="middle" font-weight="bold">Entkopplungspunkt</text>
    <text x="240" y="175" fill="#9fb0c3" font-size="10" text-anchor="middle">(Kundenauftrags-Entkopplung)</text>
    <polygon points="445,92 432,84 432,100" fill="#9fb0c3"/>
  </svg>
  <div class="cap">Abb.: Übergang von prognosegetriebener (Push) zu auftragsgetriebener (Pull) Steuerung</div>
  </div>
  <table>
    <tr><th>Konzept</th><th>Kern</th></tr>
    <tr><td>Push vs. Pull</td><td>prognosegetrieben (auf Lager) vs. nachfragegetrieben (auf Auftrag)</td></tr>
    <tr><td>Entkopplungspunkt</td><td>Umschalten von Push auf Pull (Kundenauftrags-Entkopplung)</td></tr>
    <tr><td>Postponement</td><td>späte Produktdifferenzierung ⇒ Flexibilität, weniger Bestand</td></tr>
    <tr><td>Lean vs. Agile</td><td>Effizienz (stabile Nachfrage) vs. Reaktionsfähigkeit (volatil); „leagile“ kombiniert</td></tr>
    <tr><td>Make-to-Stock / -to-Order</td><td>auf Lager (Prognose) vs. auf Kundenauftrag</td></tr>
    <tr><td>Cross-Docking</td><td>Umschlag ohne nennenswerte Lagerung</td></tr>
    <tr><td>CPFR</td><td>gemeinsame Planung/Prognose über Unternehmensgrenzen</td></tr>
  </table>
  <h3>Kennzahlen</h3>
  <p><strong>OTIF</strong> (On-Time-In-Full) misst Liefertreue. <strong>Order-to-Cash</strong> (Auftrag → Zahlungseingang) und <strong>Purchase-to-Pay</strong> (Bestellung → Zahlung) sind zentrale End-to-End-Prozesse.</p>
  <h3>Resilienz & Technologie</h3>
  <p><strong>Resilience:</strong> Widerstands- und Anpassungsfähigkeit gegenüber Störungen. <strong>Technologien:</strong> EDI, IoT, Track-and-Trace und Plattformen schaffen Transparenz.</p>`
},

];