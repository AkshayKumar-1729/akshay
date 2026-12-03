# attendance_buffy

**One-line pitch:** A personal subject-wise attendance tracker that lets a first-year student test "what-if" leaves and spot danger-zone subjects before dropping below 75%.

## 1. The person and the problem

**Person:** A first-year college student trying to keep at least 75% attendance in every subject to write semester exams.

**Pain:** Missing long 3-hour lab periods drops attendance fast, and manually tracking subject-wise hours to know if taking leave is safe is hard.

## 2. When and where they use it

In college, when planning a holiday for tomorrow, to check how much a leave will dent their attendance.

## 3. Features (most important first)

1. Auto-calculate current attendance % per subject
2. "What-if" leave checker for upcoming class hours
3. Color-coded danger zone subjects in a timetable view

## 4. The story of use

1. A first-year student is in college and wants to plan a holiday for tomorrow.
2. They open `attendance_buffy` and check tomorrow's timetable.
3. They see tomorrow's subjects and each subject's current attendance percentage at a glance.
4. They tap forecast for taking leave tomorrow.
5. The app shows how much the leave drops each subject's attendance, so they can decide whether to take leave.

## 5. What the app remembers

The student's attendance data across the semester, updated as they add classes.
Sample subjects: Maths, Physics, Chemistry.

## 6. Checks

**Check 1: Timetable shows current attendance percentage**
- Start: Add Maths (8 attended, 10 total) to tomorrow's timetable.
- Do: Open the timetable view.
- See: Maths with 80%.

**Check 2: "What-if" leave forecast warns when below 75%**
- Start: Maths has 8 attended out of 10 total, with 3 hours tomorrow.
- Do: Tap forecast leave for tomorrow.
- See: 61.5% (or 62%) and a warning that it is below 75% and they cannot attend the exam.

**Check 3: Danger zone warning when close to 80%**
- Start: Physics has 78 attended out of 100 total (78%).
- Do: Open the timetable view.
- See: Physics shows 78% with a warning (close to 80%).

**Check 4: Empty subject name is flagged**
- Start: Empty app.
- Do: Leave the subject name empty and tap add.
- See: A warning that subject name cannot be empty, and nothing is added.

## 7. Edge cases

- If the subject name or hours box is empty, flag it and do not add.
- If total hours is 0, show a warning and suggest 45 hours per subject as the default.
- If letters are typed where a number goes, allow only numbers there.
- Maximum 10 subjects per semester.

## 8. Look and feel

nice, neat looking, gets the job done

## 9. Not doing

- No login.
- Cannot predict for multiple day leaves (only one day at a time).
- No sharing data with other people or other devices.

## 10. Later

- Safe-leave counter
