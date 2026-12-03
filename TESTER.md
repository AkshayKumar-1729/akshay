# TESTER.md: test Part 4

## 1. Wait for Part 4

1. Open the live site: https://akshaykumar-1729.github.io/akshay/?part=4
2. Look at the bottom of the page. Wait until it says **Part 4**.
3. It takes about 1 minute after the push. Pull down to refresh the page.

## 2. Start clean

Before each check, open this link. It clears old data: https://akshaykumar-1729.github.io/akshay/?reset=1&part=4

## 3. Do these checks

**Check 3: Danger zone warning when close to 80%**
1. Start: Open the clean link above. Physics has 78 attended out of 100 total (78%).
2. Do: Look at Tomorrow's Timetable.
3. See: **Physics** shows **78%** with a yellow warning (`Warning: close to 80%`).

Did you see exactly that? Yes means pass. No means bug.

## 4. Try to break it

Update **Chemistry** to **30** attended and **45** total. Does it turn red with `Danger: below 75%`?

## 5. Be the person

Use the app like a first-year college student for 2 minutes. Does anything feel wrong?

## 6. Report a bug

1. Open this repo in the GitHub app. Tap **Issues**, then **+**.
2. Title: `Bug:` and a few words.
3. Text, three lines:
   I did: ...
   I saw: ...
   I expected: ...
4. Tap **Create**.

Also write down where the agent went wrong. That is your demo story.
