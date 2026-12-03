# TESTER.md: test Part 2

## 1. Wait for Part 2

1. Open the live site: https://akshaykumar-1729.github.io/akshay/?part=2
2. Look at the bottom of the page. Wait until it says **Part 2**.
3. It takes about 1 minute after the push. Pull down to refresh the page.

## 2. Start clean

Before each check, open this link. It clears old data: https://akshaykumar-1729.github.io/akshay/?reset=1&part=2

## 3. Do these checks

**Check 1: Timetable shows current attendance percentage**
1. Start: Open the clean link above. Maths has 8 attended and 10 total.
2. Do: Look at Maths in the list. Then add a new subject (for example, English with 9 attended and 10 total) and tap **Save Subject**.
3. See: Maths shows **80%**, and English appears with **90%**.

Did you see exactly that? Yes means pass. No means bug.

## 4. Try to break it

Close the tab and open the site again (without `reset=1`). Is English still there?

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
