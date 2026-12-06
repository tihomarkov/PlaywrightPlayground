# Checkpoint 1 · TypeScript (individual)

Work **alone**, without help from your team. Time: about **1.5 hours**.
Deadline: **Monday 7 Dec, 08:00**.

Purpose: show us early who needs help, while there is still time.
It is fine if you do not finish everything — submit what you have.

## What you do

Each `src/taskN-*.ts` file has functions that say `throw new Error('TODO ...')`.
Replace the TODO with working code until the tests in `src/taskN-*.test.ts` pass.

- **Do not change the tests** (except in Task 6, where you write them).
- Every function has an example and a **Hint** in the comment above it. Read it first.
- Go in order: the tasks get a little harder each time.

| Task | File | Topic | Points |
|------|------|-------|--------|
| 1 | `task1-functions.ts` | functions, strings, if/throw | 10 |
| 2 | `task2-objects.ts` | objects, spread | 15 |
| 3 | `task3-arrays.ts` | filter, map, loops | 20 |
| 4 | `task4-classes.ts` | a class with a getter | 20 |
| 5 | `task5-async.ts` | async / await, try / catch | 20 |
| 6 | `task6-validation.test.ts` | write your own unit tests | 15 |

## Setup (5 minutes)

```bash
git clone <the checkpoint-1 link from Classroom>
cd checkpoint-1
git checkout -b checkpoint-<your-name>
npm install
```

## Run the tests

```bash
npm test                 # all tests
npx vitest run task1     # only Task 1 (works for task2 ... task6)
npm run test:watch       # re-runs the tests every time you save
npm run typecheck        # TypeScript must show no errors
```

At the start almost every test is red. That is expected.
Read the failing test name and the "Expected / Received" lines: they tell you what is missing.

## Done when

- `npm test` is green (or as green as you could get it)
- `npm run typecheck` shows no errors
- Task 6 has at least 4 real tests instead of `test.todo`

## Submit

```bash
git add .
git commit -m "Checkpoint 1 - <your name>"
git push -u origin checkpoint-<your-name>
```

Then on GitHub open a **Pull Request** from your branch, assign it to the trainer,
and paste the PR link in Classroom and click **Turn in**.

Stuck with Git? Zip your `src` folder, attach it in Classroom and click **Turn in**.
Submitting something is always better than submitting nothing.
