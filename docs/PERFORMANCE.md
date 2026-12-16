# Performance notes

Baseline: commit `9719487` (the Day 11 build). Measured on an Android emulator with installed EAS preview builds. Cold start is the median of 8 runs of `adb shell am start -W` (TotalTime, time to first frame) after 2 warm-up runs.

| Metric            | Before (Day 11)                   | After (Day 12)  |
| ----------------- | --------------------------------- | --------------- |
| Onboarding images | 3,227 KB (3 PNG)                  | 279 KB (3 WebP) |
| APK size          | \_\_\_ MB                         | \_\_\_ MB       |
| Cold start        | 3,404.5 ms (min 2,886, max 3,872) | \_\_\_ ms       |
| Offline cache     | not measured                      | not measured    |

## What changed

- Onboarding images converted from PNG to WebP and resized from 1254 px.
- The offline cache now saves only the feed and comments, and only the first two feed pages.

## What I did not change

- No assets to delete: `assets/images` only holds files the app config uses.
- Re-renders were not measured. React Compiler is on.
- FlashList was not adopted: the Saved list relies on Reanimated layout animations, which it doesn't support.
