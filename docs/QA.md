# QA log

Device: ___ · Build: ___ · Date: ___

## Checklist

| #   | Scenario                                                                               | Result |
| --- | -------------------------------------------------------------------------------------- | ------ |
| 1   | Fresh start: splash, onboarding, Skip works, lands on Login                            |        |
| 2   | Wrong password shows the error banner and shakes; the demo account signs in            |        |
| 3   | Sign up: each validation error appears; the keyboard doesn't hide the button           |        |
| 4   | Close the app while signed in, reopen: straight to the feed                            |        |
| 5   | Sign out lands on Login, not onboarding                                                |        |
| 6   | Sign out, then sign up as a new person: no bookmarks from the previous account         |        |
| 7   | Pull to refresh at the top works; pulling mid-list does nothing                        |        |
| 8   | Double-tap a card quickly: the story opens once                                        |        |
| 9   | Search: type fast, clear, no stale results; no-results state; closing search clears it |        |
| 10  | Switch topic chips quickly: no flicker or wrong list                                   |        |
| 11  | Airplane mode: banner appears; the cached feed stays; pull to refresh doesn't hang     |        |
| 12  | Cold start offline: cached feed shows                                                  |        |
| 13  | Scroll to the end of a topic: footer says all caught up                                |        |
| 14  | Open a story: comments load; bookmark syncs with the Saved tab                         |        |
| 15  | Open `microscreens://story/8863` signed in, then signed out                            |        |
| 16  | A bad link (`story/999999999999`) shows "Story not found"                              |        |
| 17  | Close a story that was opened from a link: it goes to the feed                         |        |
| 18  | Share a story: the sheet opens and the link works                                      |        |
| 19  | Open the article in the browser and come back                                          |        |
| 20  | Saved: swipe to remove; empty state; badge count matches                               |        |
| 21  | Theme: Light, Dark and System; change the phone's theme while the app is open          |        |
| 22  | Accent colour changes every screen (buttons, chips, toggle, hero)                      |        |
| 23  | Reduce motion on: cards fade, the onboarding image stops floating                      |        |
| 24  | Largest system font size: nothing clipped on Feed, Settings, tabs                      |        |
| 25  | TalkBack: cards, bookmark, tabs and the offline banner are announced                   |        |
| 26  | Android back button: Feed exits, a story closes, Settings closes                       |        |
| 27  | Clear cache works; Replay onboarding works                                             |        |
| 28  | Slow network: skeletons, then content, no blank screen                                 |        |

## Bug log

| ID  | Scenario # | Steps | Expected | Actual | Status |
| --- | ---------- | ----- | -------- | ------ | ------ |
| B1  |            |       |          |        |        |
