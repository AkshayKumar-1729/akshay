# TASKS.md: our plan

## Handoff note

- Done: Part 1, Part 2, Part 3, Part 4, Part 5
- Next: /5-verify
- Known problem: none

## Parts

- [x] **Part 1: Main view with sample data.** The app opens and shows Maths, Physics, and Chemistry with their attended and total hours. Nice, neat look. Checks: none yet.
- [x] **Part 2: Auto-calculate current attendance % per subject.** Add or update a subject's attended and total hours. The app calculates and saves the attendance percentage. Checks: 1.
- [x] **Part 3: "What-if" leave checker for upcoming class hours.** Enter tomorrow's class hours for a subject and tap forecast leave. The app shows the new percentage and warns if it drops below 75%. Checks: 2.
- [x] **Part 4: Color-coded danger zone subjects in a timetable view.** Show tomorrow's subjects in a timetable view with color-coded warnings when close to 80% or below 75%. Checks: 1, 3.
- [x] **Part 5: Edge cases.** Empty name or hours flagged, zero total hours warns and suggests 45 hours default, numbers-only inputs, and maximum 10 subjects per semester. Checks: 4.
