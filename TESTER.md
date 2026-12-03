# TESTER.md: test Part 3

## 1. Wait for Part 3

1. Open the live site: https://akshaykumar-1729.github.io/akshay/?part=3
2. Look at the bottom of the page. Wait until it says **Part 3**.
3. It takes about 1 minute after the push. Pull down to refresh the page.

## 2. Start clean

Before each check, open this link. It clears old data: https://akshaykumar-1729.github.io/akshay/?reset=1&part=3

## 3. Do these checks

**Check 2: "What-if" leave forecast warns when below 75%**
1. Start: Open the clean link above. Maths has 8 attended out of 10 total.
2. Do: Select **Maths**, enter **3** for Tomorrow's hours, and tap **Forecast Leave**.
3. See: **61.5%** and a red warning that it is below 75% and you cannot attend the exam.

Did you see exactly that? Yes means pass. No means bug.

## 4. Try to break it

Forecast leave for **Physics** (78 / 100) with **1** hour tomorrow. Does it show a warning?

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
