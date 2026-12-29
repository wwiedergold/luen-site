---
title: "Sleeping Heart Rate Calculator"
seoTitle: "Sleeping Heart Rate Calculator — Overnight BPM Percentile by Age | Luen"
description: "Check your sleeping heart rate by age and sex. Enter overnight BPM from Apple Watch and see how it compares with published study averages. Free calculator."
subtitle: "Enter your age, sex, and sleeping heart rate to see how your overnight number compares with Apple Watch study averages for your age group."
ogTitle: "Sleeping Heart Rate Calculator by Age and Gender"
jsonLd: true
campaignCta: true
appStoreCampaign: "sleep-hr-calc"
calculatorJS: "js/sleep-hr-calculator.js"
sitemap:
  priority: 0.9
  changefreq: monthly
calculatorHTML: |
  <div class="calculator" id="calculator">
      <div class="calc-field">
          <label class="calc-label">Sex</label>
          <div class="toggle-group" id="sex-toggle" role="radiogroup" aria-label="Sex">
              <button type="button" class="toggle-btn active" data-value="male" role="radio" aria-checked="true">Male</button>
              <button type="button" class="toggle-btn" data-value="female" role="radio" aria-checked="false">Female</button>
          </div>
      </div>
      <div class="calc-field">
          <label class="calc-label">Reading type</label>
          <div class="toggle-group" id="reading-toggle" role="radiogroup" aria-label="Reading type">
              <button type="button" class="toggle-btn active" data-value="average" role="radio" aria-checked="true">Overnight average</button>
              <button type="button" class="toggle-btn" data-value="lowest" role="radio" aria-checked="false">Lowest overnight</button>
          </div>
      </div>
      <div class="calc-field">
          <label class="calc-label" for="age-input">Age</label>
          <input type="number" id="age-input" class="calc-input" placeholder="e.g. 35" min="18" max="89" inputmode="numeric">
      </div>
      <div class="calc-field">
          <label class="calc-label" for="shr-input">Sleeping heart rate (bpm)</label>
          <input type="number" id="shr-input" class="calc-input" placeholder="e.g. 58" min="30" max="120" inputmode="numeric">
          <p class="calc-hint">Apple Watch: Health app → Browse → Heart, or the Sleep view for overnight heart rate. Prefer a 7-night average over a single night. 68 bpm and 72 bpm are common search values — enter yours, not a target.</p>
      </div>
      <button type="button" class="calc-submit" id="calc-submit">See Your Comparison</button>
  </div>
  <div class="result" id="result">
      <div class="result-card">
          <div class="result-percentile" id="result-percentile">--</div>
          <div class="result-percentile-label">Estimated overnight percentile</div>
          <div class="result-bar-container">
              <div class="result-bar-labels">
                  <span>Higher overnight HR</span>
                  <span>Lower overnight HR</span>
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
                  <div class="result-detail-label">Your sleeping HR</div>
              </div>
              <div class="result-detail">
                  <div class="result-detail-value" id="result-median">--</div>
                  <div class="result-detail-label">Study average</div>
              </div>
          </div>
          <div class="result-cta">
              <p><strong>Track overnight heart rate with your other Apple Watch trends.</strong> Luen is free on the App Store, with no in-app purchases. It shows sleeping heart rate next to resting heart rate, sleep, and VO2 Max.</p>
              <a href="https://apps.apple.com/app/apple-store/id6758587026?ct=sleep-hr-calc&amp;mt=8" class="cta-button" data-umami-event="app-store-click" data-umami-event-campaign="sleep-hr-calc" data-umami-event-lang="en">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  Download for iOS
              </a>
          </div>
      </div>
  </div>
faq:
  - question: "What is a normal sleeping heart rate?"
    answer: "In the Apple Heart and Movement Study, average sleep heart rate on Apple Watch sat mostly in the high 50s to mid 60s bpm, depending on age and sex. Women averaged a few beats higher than men. A lowest overnight reading is often lower than the all-night average. Your own multi-night baseline matters more than one bpm value."
  - question: "Is 68 bpm a good sleeping heart rate?"
    answer: "68 bpm is close to or a little above the Apple Watch study averages for many adult age groups, especially men. It is not automatically a warning sign. Check whether 68 is typical for you, whether you drank alcohol or trained late, and whether the number is an overnight average or a single spike."
  - question: "Where do I find sleeping heart rate on Apple Watch?"
    answer: "Apple Watch records heart rate during sleep when Sleep tracking is on. On iPhone, open the Health app and look under Heart or Sleep for overnight heart rate. Resting heart rate is a different metric: it is taken while you are awake and still."
  - question: "Is this calculator a medical diagnosis?"
    answer: "No. It compares your number with published averages and an estimated percentile. It cannot diagnose a heart or sleep condition. Talk to a clinician if you have symptoms such as fainting, chest pain, or a sudden sustained change."
related:
  - title: "Resting Heart Rate While Sleeping"
    url: "/learn/resting-heart-rate-while-sleeping/"
  - title: "Resting Heart Rate Percentile Calculator"
    url: "/tools/resting-heart-rate-percentile-calculator/"
  - title: "How Sleep Affects Your Heart Rate"
    url: "/learn/does-sleep-affect-heart-rate/"
  - title: "Apple Watch Resting Heart Rate Trends"
    url: "/learn/apple-watch-resting-heart-rate-trends/"
  - title: "What Is a Normal Resting Heart Rate?"
    url: "/learn/normal-resting-heart-rate/"
---

## How this sleeping heart rate calculator works

This tool compares your overnight heart rate with **mean sleep heart rate** from the Apple Heart and Movement Study (2026 update). That analysis used 57,582 Apple Watch users who had at least seven nights of Sleep-app data between January 2021 and February 2025.

Apple has not published a full percentile table for sleeping heart rate. The percentile on this page is an **estimate**: it starts from published night-time ECG percentiles in healthy adults aged 50–65, then shifts those anchors by the Apple Watch study average for your age and sex. Treat the percentile as orientation, not a lab ranking.

A lower overnight heart rate usually maps to a higher percentile here, the same direction as our [resting heart rate percentile calculator](/tools/resting-heart-rate-percentile-calculator/). Sleeping heart rate and daytime resting heart rate are not the same number. For the difference, read [resting heart rate while sleeping](/learn/resting-heart-rate-while-sleeping/).

## Apple Watch study averages by age

These are mean sleep heart rates, not “ideal” targets.

<div class="table-wrapper">
    <table class="data-table" aria-label="Average Apple Watch sleep heart rate by age and sex">
        <thead>
            <tr>
                <th>Age</th>
                <th>Men (bpm)</th>
                <th>Women (bpm)</th>
            </tr>
        </thead>
        <tbody>
            <tr><td>18–19</td><td>59.6</td><td>62.2</td></tr>
            <tr><td>20–29</td><td>56.6</td><td>62.9</td></tr>
            <tr><td>30–39</td><td>58.1</td><td>63.9</td></tr>
            <tr><td>40–49</td><td>59.1</td><td>64.1</td></tr>
            <tr><td>50–59</td><td>59.1</td><td>62.4</td></tr>
            <tr><td>60–69</td><td>57.4</td><td>60.6</td></tr>
            <tr><td>70–79</td><td>55.9</td><td>59.4</td></tr>
            <tr><td>80–89</td><td>55.4</td><td>59.3</td></tr>
        </tbody>
    </table>
</div>

Source: Apple Heart and Movement Study, Heart Health Trends 2026, Table 7. Values are group averages. Fit, healthy adults can sit several beats below these means; alcohol, illness, and short sleep can sit several beats above.

## Overnight average vs lowest reading

Search queries such as “68 bpm sleeping heart rate” or “48 bpm while sleeping” often mix two numbers:

- **Overnight average** — closer to the study means above, often high 50s to mid 60s
- **Lowest overnight reading** — often lower, sometimes in the 40s for fit adults

Enter the type of number you actually have. Comparing a lowest-minute value with an all-night average will make the percentile look better than it is.

## What moves sleeping heart rate

Alcohol, late meals, heat, illness, stress, and hard training days commonly raise overnight heart rate. A single high night is weak evidence. A rise that lasts a week, especially with symptoms, is more useful to take seriously. Sleep also interacts with [resting heart rate](/learn/does-sleep-affect-heart-rate/) and recovery.

This calculator does not replace Apple Health. It only helps you place one number. For trends across nights, use the Watch data itself.
