---
title: "How Apple Watch Estimates VO2 Max"
seoTitle: "How Does Apple Watch Calculate Cardio Fitness and VO2 Max? | Luen"
description: "How Apple Watch estimates Cardio Fitness (VO2 max) from outdoor walks, runs, and hikes — which sensors it uses, what Health profile data matters, and what the number is not."
subtitle: "Cardio Fitness on Apple Watch is a VO2 max estimate, not a lab test. Here is how the Watch builds that number from heart rate, motion, and your Health profile."
date: 2026-12-29
lastmod: 2026-12-29
ogTitle: "How Does Apple Watch Calculate Cardio Fitness?"
campaignCta: true
appStoreCampaign: "vo2-estimate"
sitemap:
  priority: 0.8
  changefreq: monthly
faq:
  - question: "How does Apple Watch calculate my Cardio Fitness score?"
    answer: "Apple Watch estimates VO2 max by measuring how hard your heart works during an Outdoor Walk, Outdoor Run, or Hiking workout. It combines heart-rate response with pace and motion, then uses age, sex, height, weight, and heart-rate medications from your Health profile. The result is a submaximal estimate in ml/kg/min, shown in Health as Cardio Fitness."
  - question: "How does Apple Watch measure VO2 max if I never run to exhaustion?"
    answer: "It does not measure peak oxygen use directly. It predicts VO2 max from submaximal effort: how much your heart rate rises for a given outdoor pace on relatively flat ground. You do not need to reach your maximum heart rate, but the Watch still needs a usable estimate of that maximum."
  - question: "Does Apple Watch calculate VO2 max from indoor workouts?"
    answer: "No. Apple’s Cardio Fitness estimate from Apple Watch comes from Outdoor Walk, Outdoor Run, and Hiking workouts in the Workout app. Indoor walks, treadmill runs, cycling, and gym sessions do not produce that Watch estimate. Newer iPhones can also run a separate Step Test in the Health app."
  - question: "What VO2 max range can Apple Watch estimate?"
    answer: "Apple documents a supported range of 14–65 ml/kg/min on Apple Watch Series 3 or later. Cardio Fitness classifications are available to users 18 or older who do not have an active pregnancy logged in Health."
related:
  - title: "What Is Cardio Fitness? A Simple Explanation"
    url: "/learn/what-is-cardio-fitness/"
  - title: "How Accurate Is Apple Watch VO2 Max?"
    url: "/learn/apple-watch-vo2-max-accuracy/"
  - title: "Why Isn’t My Apple Watch VO2 Max Updating?"
    url: "/learn/apple-watch-vo2-max-not-updating/"
  - title: "How Often Does Apple Watch Update VO2 Max?"
    url: "/learn/how-often-apple-watch-updates-vo2-max/"
  - title: "VO2 Max Percentile Calculator"
    url: "/tools/vo2-max-percentile-calculator/"
---

Apple Watch does not put a mask on your face and measure oxygen. It **estimates** [VO2 max](/learn/what-is-cardio-fitness/) — the Cardio Fitness number in the Health app — from how your heart responds to outdoor walking, running, or hiking. That is why two people with the same pace can get different numbers, and why a treadmill session can leave the reading unchanged.

Searchers often ask how Apple Watch calculates Cardio Fitness. The short answer: heart rate versus outdoor pace, cleaned up with motion sensors and your Health profile. The longer answer is below, based on Apple’s support notes and its Cardio Fitness white paper.

## What Cardio Fitness actually is

In the Health app, **Cardio Fitness** is Apple’s name for estimated VO2 max, reported in milliliters of oxygen per kilogram of body weight per minute (ml/kg/min). A higher number means your body can use more oxygen at peak effort. Labs measure that with a mask during a maximal test. Apple Watch predicts it from easier outdoor effort.

Apple Watch Series 3 or later can record this estimate. Apple currently documents a supported range of **14–65 ml/kg/min**. Classifications (Low, Below Average, and so on) are for people 18 or older without an active pregnancy logged in Health.

## How Apple Watch calculates the estimate

During a qualifying outdoor workout, the Watch looks at the relationship between:

- **Heart rate**, from the optical sensor
- **Pace and movement**, from GPS plus the accelerometer and gyroscope
- **Terrain**, because steep grades change the work your body is doing without a matching change in pace

From that, it predicts what your oxygen use would be at maximum effort. You do not have to sprint. Apple’s current white paper describes the required exertion as roughly a **30% increase across the range from resting heart rate to max**. A very easy stroll may not qualify.

Apple also uses details from Health:

- Age
- Sex
- Height
- Weight
- Medications that can limit heart rate

If those profile fields are wrong, the estimate can be systematically off even when the workout itself looks fine. If you take a beta blocker or similar medicine, Apple lets you note that in Health Details so the prediction can account for a lower peak heart rate. Without that, the Watch may **overestimate** VO2 max, because a capped heart rate can look like unusually high fitness.

## Which workouts count

Apple’s support page lists three Workout app types:

- Outdoor Walk
- Outdoor Run
- Hiking

Indoor workouts, including treadmill and gym equipment, do not count toward the Watch estimate. Apple also notes that push workouts (for example, pushing a wheelchair) are not supported. Carrying a heavy pack, walking on sand, or pushing a stroller can make the estimate less available or less accurate, because the Watch cannot fully see that extra work.

A first estimate usually needs **at least a day of wear**, then several qualifying outdoor workouts and some passive measurements. Apple’s white paper also says the first such workout does not generate a value.

## What the number is not

The Cardio Fitness value is a **submaximal prediction**. It is useful for trend, age comparison, and spotting a real change in fitness. It is not the same as a lab VO2 max, and a single reading can move with heat, hills, illness, a loose band, or a cooldown walk after harder training.

If you want the research view of error versus lab tests, read [how accurate Apple Watch VO2 max is](/learn/apple-watch-vo2-max-accuracy/). If the number has gone stale, see [why VO2 max isn’t updating](/learn/apple-watch-vo2-max-not-updating/). For how often a new value can appear, see [how often Apple Watch updates VO2 max](/learn/how-often-apple-watch-updates-vo2-max/).

On supported iPhones, Apple also offers a camera-based **Step Test** in the Health app. That assessment can produce a VO2 max estimate that differs from workout-based Cardio Fitness. Treat it as a separate measurement path, not as proof that the Watch estimate is wrong.

## Where to see it

On iPhone: Health → Browse → Heart → Cardio Fitness. On some newer iOS versions Apple groups this under Heart and Lungs. You can view day, week, month, 6-month, and year averages, and compare levels for your age and sex.

Luen reads the same Apple Health Cardio Fitness samples and shows the trend next to sleep, workouts, and resting heart rate. The estimate still comes from Apple Watch. Luen does not invent a second VO2 max.
