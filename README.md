# Wonderlic Practice

Free practice for the timed cognitive section of the Wonderlic test: **50 questions in 12 minutes, no calculator**.

Take a full timed test, see every answer and how long each one took, and get a short plan that tells you what to study, what to speed up and what to skip.

> Not affiliated with or endorsed by Wonderlic, Inc. The questions are original, modeled on the publicly described question types and difficulty progression; they are not real test items. No practice tool can guarantee a score.

## What you get

| Section | What it does |
|---|---|
| **Level path** | Easy, Medium and Hard tests of 20 questions at the real pace (4:48). Score 16/20 to unlock the next level, 18/20 to skip one. |
| **Practice tests** | 5 fixed full tests, ordered from easy to hard like the real test, (same questions every retake, so you can measure progress) plus unlimited random, half (25 · 6:00) and sprint (10 · 2:24) tests. |
| **Results** | Score, pace, time spent on every question, accuracy and average time per category, and the full answer list with an explanation for each item. Filter by wrong or skipped, or by questions over 30 s. |
| **Study advice** | For each category: *Study first*, *Build speed*, or *Don't spend time here*, plus time-management tips (ran out of time, stopped early, rushed). One click opens a drill for that category. |
| **Topic drills** | Untimed questions with instant feedback, filtered by Math, Series, Verbal, Logic or Attention. |
| **Study guide** | Time strategy, question types, tips for the untimed personality and motivation parts, a worked lesson per category, vocabulary, mental math tables and a five-day plan. |
| **Official docs** | Links to Wonderlic's own pages and its free sample assessment. |

## How to use it

1. Climb the **level path**: Easy, then Medium, then Hard.
2. Take **Test 1** as your baseline.
3. Read **What to do next** on the results screen and the matching lessons in the study guide.
4. Drill your weak categories until you get 8 of 10 right.
5. Take Tests 2–5 over the next days. Aim for 28 or more.

## Stack

On purpose, there is almost nothing here.

- **One file**: `index.html` holds the HTML, CSS and plain JavaScript. No framework, no build step, no dependencies.
- **No backend**: everything runs in the browser. Attempt history is saved in `localStorage` and never leaves the device.
- **Questions**: about 70 hand-written items (`BANK`) plus generators (`GEN`) that create new math, series, verbal (synonyms, antonyms, analogies, odd one out, word scrambles), logic (syllogisms, ordering) and attention questions with explanations. The fixed tests use a seeded random generator, so they come out the same every time.
- **Tests**: `test.mjs` runs with plain Node, no packages.

```
index.html   the whole app
icon.svg     tab and home-screen icon
test.mjs     self-check: node test.mjs
README.md
LICENSE      MIT
```

## Run locally

Open `index.html` in any browser. That's it.

## Test

```sh
node test.mjs
```

It checks that every generator produces valid questions (one correct answer, no duplicate options), that the fixed tests are deterministic, and that the study-advice rules give the expected verdicts.

## Deploy

It is a static site, so any static host works. On Vercel, import the repository with the **Other** framework preset and no build command.

## Contributing

Pull requests that add questions or fix explanations are welcome.

- Hand-written items go in `BANK` as `[category, question, correct, [wrong answers], explanation]`.
- Generated items go in `GEN`: a function that returns `mk(category, question, correct, wrongs, explanation)`.
- Every item needs exactly one correct answer, distinct options and a one-line explanation of the method.
- Run `node test.mjs` before opening a pull request.

Please keep it simple: no frameworks, no build tools, no tracking.

## License

[MIT](LICENSE)
