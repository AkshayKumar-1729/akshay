# TESTER.md: test Part 5

## 1. Wait for Part 5

1. Open the live site: https://akshaykumar-1729.github.io/akshay/?part=5
2. Look at the bottom of the page. Wait until it says **Part 5**.
3. It takes about 1 minute after the push. Pull down to refresh the page.

## 2. Start clean

Before each check, open this link. It clears old data: https://akshaykumar-1729.github.io/akshay/?reset=1&part=5

## 3. Do these checks

**Check 4: Empty subject name is flagged**
1. Start: Open the clean link above.
2. Do: Leave the subject name empty and tap **Save Subject**.
3. See: A warning (`Subject name cannot be empty.`), and nothing is added.

Did you see exactly that? Yes means pass. No means bug.

## 4. Try to break it

Enter a subject with **0** total hours. Does it warn and suggest **45** hours per subject?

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
