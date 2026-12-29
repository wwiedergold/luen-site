---
title: "Schlafherzfrequenz-Rechner"
seoTitle: "Schlafherzfrequenz-Rechner — Nächtliche BPM nach Alter vergleichen | Luen"
description: "Prüfe deine Schlafherzfrequenz nach Alter und Geschlecht. Gib nächtliche BPM von der Apple Watch ein und vergleiche sie mit veröffentlichten Studiendurchschnitten."
subtitle: "Gib Alter, Geschlecht und Schlafherzfrequenz ein und sieh, wie dein Nachtwert zu Apple-Watch-Studiendurchschnitten deiner Altersgruppe steht."
ogTitle: "Schlafherzfrequenz-Rechner nach Alter und Geschlecht"
jsonLd: true
campaignCta: true
appStoreCampaign: "sleep-hr-calc-de"
calculatorJS: "js/sleep-hr-calculator.js"
sitemap:
  priority: 0.9
  changefreq: monthly
calculatorHTML: |
  <div class="calculator" id="calculator">
      <div class="calc-field">
          <label class="calc-label">Geschlecht</label>
          <div class="toggle-group" id="sex-toggle" role="radiogroup" aria-label="Geschlecht">
              <button type="button" class="toggle-btn active" data-value="male" role="radio" aria-checked="true">Männlich</button>
              <button type="button" class="toggle-btn" data-value="female" role="radio" aria-checked="false">Weiblich</button>
          </div>
      </div>
      <div class="calc-field">
          <label class="calc-label">Art des Werts</label>
          <div class="toggle-group" id="reading-toggle" role="radiogroup" aria-label="Art des Werts">
              <button type="button" class="toggle-btn active" data-value="average" role="radio" aria-checked="true">Nachtschnitt</button>
              <button type="button" class="toggle-btn" data-value="lowest" role="radio" aria-checked="false">Tiefstwert nachts</button>
          </div>
      </div>
      <div class="calc-field">
          <label class="calc-label" for="age-input">Alter</label>
          <input type="number" id="age-input" class="calc-input" placeholder="z. B. 35" min="18" max="89" inputmode="numeric">
      </div>
      <div class="calc-field">
          <label class="calc-label" for="shr-input">Schlafherzfrequenz (bpm)</label>
          <input type="number" id="shr-input" class="calc-input" placeholder="z. B. 58" min="30" max="120" inputmode="numeric">
          <p class="calc-hint">Apple Watch: Health-App → Übersicht → Herz, oder die Schlafansicht für die nächtliche Herzfrequenz. Lieber einen 7-Nächte-Schnitt als eine einzelne Nacht. 48 bpm im Schlaf ist eine häufige Suchanfrage — gib deinen Wert ein, kein Ziel.</p>
      </div>
      <button type="button" class="calc-submit" id="calc-submit">Vergleich anzeigen</button>
  </div>
  <div class="result" id="result">
      <div class="result-card">
          <div class="result-percentile" id="result-percentile">--</div>
          <div class="result-percentile-label">Geschätztes Nacht-Perzentil</div>
          <div class="result-bar-container">
              <div class="result-bar-labels">
                  <span>Höhere Nachtherzfrequenz</span>
                  <span>Niedrigere Nachtherzfrequenz</span>
              </div>
              <div class="result-bar">
                  <div class="result-bar-fill" id="result-bar-fill" style="width: 0%">
                      <div class="result-bar-marker"></div>
                  </div>
              </div>
          </div>
          <div class="result-category" id="result-category">--</div>
          <p class="result-description" id="result-description"></p>
          <div class="result-details">
              <div class="result-detail">
                  <div class="result-detail-value" id="result-shr">--</div>
                  <div class="result-detail-label">Deine Schlaf-HF</div>
              </div>
              <div class="result-detail">
                  <div class="result-detail-value" id="result-median">--</div>
                  <div class="result-detail-label">Studienschnitt</div>
              </div>
          </div>
          <div class="result-cta">
              <p><strong>Verfolge die nächtliche Herzfrequenz mit deinen anderen Apple-Watch-Trends.</strong> Luen ist kostenlos im App Store, ohne In-App-Käufe. Es zeigt die Schlafherzfrequenz neben Ruheherzfrequenz, Schlaf und VO2 Max.</p>
              <a href="https://apps.apple.com/app/apple-store/id6758587026?ct=sleep-hr-calc-de&amp;mt=8" class="cta-button" data-umami-event="app-store-click" data-umami-event-campaign="sleep-hr-calc-de" data-umami-event-lang="de">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  Für iOS laden
              </a>
          </div>
      </div>
  </div>
faq:
  - question: "Was ist eine normale Schlafherzfrequenz?"
    answer: "In der Apple Heart and Movement Study lag die durchschnittliche Schlafherzfrequenz auf der Apple Watch je nach Alter und Geschlecht meist in den hohen 50ern bis mittleren 60ern. Frauen lagen im Schnitt einige Schläge höher als Männer. Der nächtliche Tiefstwert ist oft niedriger als der Nachtschnitt. Deine eigene Basis über mehrere Nächte zählt mehr als ein einzelner bpm-Wert."
  - question: "Ist 48 bpm im Schlaf normal?"
    answer: "48 bpm kann ein nächtlicher Tiefstwert bei fitten Erwachsenen sein und liegt unter den Studiendurchschnitten für den Nachtschnitt. Entscheidend ist, ob du den Tiefstwert oder den Durchschnitt meinst, und ob der Wert zu deiner üblichen Basis passt. Beschwerden wie Schwindel gehören ärztlich abgeklärt."
  - question: "Wo finde ich die Schlafherzfrequenz auf der Apple Watch?"
    answer: "Die Apple Watch erfasst die Herzfrequenz im Schlaf, wenn die Schlaferfassung aktiv ist. Auf dem iPhone öffnest du die Health-App und schaust unter Herz oder Schlaf nach der nächtlichen Herzfrequenz. Die Ruheherzfrequenz ist eine andere Kennzahl: Sie wird im Wachzustand in Ruhe gemessen."
  - question: "Ist dieser Rechner eine medizinische Diagnose?"
    answer: "Nein. Er vergleicht deinen Wert mit veröffentlichten Durchschnitten und einem geschätzten Perzentil. Er kann keine Herz- oder Schlaferkrankung diagnostizieren. Bei Symptomen wie Ohnmacht, Brustschmerz oder einer plötzlichen anhaltenden Veränderung solltest du ärztlichen Rat einholen."
related:
  - title: "Ruheherzfrequenz im Schlaf"
    url: "/learn/resting-heart-rate-while-sleeping/"
  - title: "Ruheherzfrequenz Perzentil-Rechner"
    url: "/tools/resting-heart-rate-percentile-calculator/"
  - title: "Wie Schlaf deine Herzfrequenz beeinflusst"
    url: "/learn/does-sleep-affect-heart-rate/"
  - title: "Apple Watch Ruheherzfrequenz-Trends"
    url: "/learn/apple-watch-resting-heart-rate-trends/"
  - title: "Was ist eine normale Ruheherzfrequenz?"
    url: "/learn/normal-resting-heart-rate/"
---

## So funktioniert der Schlafherzfrequenz-Rechner

Dieses Tool vergleicht deine nächtliche Herzfrequenz mit dem **mittleren Schlafherzfrequenz-Wert** aus der Apple Heart and Movement Study (Update 2026). Die Auswertung nutzte 57.582 Apple-Watch-Nutzer mit mindestens sieben Nächten Schlaf-App-Daten zwischen Januar 2021 und Februar 2025.

Apple hat keine vollständige Perzentiltabelle für die Schlafherzfrequenz veröffentlicht. Das Perzentil auf dieser Seite ist eine **Schätzung**: Es startet bei veröffentlichten nächtlichen EKG-Perzentilen gesunder Erwachsener zwischen 50 und 65 Jahren und verschiebt diese Anker um den Apple-Watch-Studienschnitt für dein Alter und Geschlecht. Lies das Perzentil als Orientierung, nicht als Laborrang.

Eine niedrigere Nachtherzfrequenz ergibt hier in der Regel ein höheres Perzentil, dieselbe Richtung wie beim [Ruheherzfrequenz-Perzentil-Rechner](/tools/resting-heart-rate-percentile-calculator/). Schlafherzfrequenz und Ruheherzfrequenz am Tag sind nicht dieselbe Zahl. Den Unterschied erklärt [Ruheherzfrequenz im Schlaf](/learn/resting-heart-rate-while-sleeping/).

## Apple-Watch-Studiendurchschnitte nach Alter

Das sind mittlere Schlafherzfrequenzen, keine Idealwerte.

<div class="table-wrapper">
    <table class="data-table" aria-label="Durchschnittliche Apple-Watch-Schlafherzfrequenz nach Alter und Geschlecht">
        <thead>
            <tr>
                <th>Alter</th>
                <th>Männer (bpm)</th>
                <th>Frauen (bpm)</th>
            </tr>
        </thead>
        <tbody>
            <tr><td>18–19</td><td>59,6</td><td>62,2</td></tr>
            <tr><td>20–29</td><td>56,6</td><td>62,9</td></tr>
            <tr><td>30–39</td><td>58,1</td><td>63,9</td></tr>
            <tr><td>40–49</td><td>59,1</td><td>64,1</td></tr>
            <tr><td>50–59</td><td>59,1</td><td>62,4</td></tr>
            <tr><td>60–69</td><td>57,4</td><td>60,6</td></tr>
            <tr><td>70–79</td><td>55,9</td><td>59,4</td></tr>
            <tr><td>80–89</td><td>55,4</td><td>59,3</td></tr>
        </tbody>
    </table>
</div>

Quelle: Apple Heart and Movement Study, Heart Health Trends 2026, Tabelle 7. Die Werte sind Gruppendurchschnitte. Fitte, gesunde Erwachsene können einige Schläge darunter liegen; Alkohol, Krankheit und kurzer Schlaf einige Schläge darüber.

## Nachtschnitt vs. Tiefstwert

Suchanfragen wie „48 bpm im Schlaf“ oder „68 bpm sleeping heart rate“ vermischen oft zwei Zahlen:

- **Nachtschnitt** — näher an den Studienmitteln oben, oft hohe 50er bis mittlere 60er
- **Nächtlicher Tiefstwert** — oft niedriger, bei fitten Erwachsenen manchmal in den 40ern

Gib die Art von Wert ein, die du wirklich hast. Wer einen Tiefstwert mit einem Nachtschnitt vergleicht, lässt das Perzentil besser aussehen, als es ist.

## Was die Schlafherzfrequenz bewegt

Alkohol, späte Mahlzeiten, Hitze, Krankheit, Stress und harte Trainingstage heben die nächtliche Herzfrequenz häufig an. Eine einzelne hohe Nacht ist schwache Evidenz. Ein Anstieg über eine Woche, besonders mit Beschwerden, verdient mehr Aufmerksamkeit. Schlaf hängt auch mit der [Ruheherzfrequenz](/learn/does-sleep-affect-heart-rate/) und der Erholung zusammen.

Dieser Rechner ersetzt Apple Health nicht. Er hilft nur, eine Zahl einzuordnen. Für Trends über mehrere Nächte nutzt du die Watch-Daten selbst.
