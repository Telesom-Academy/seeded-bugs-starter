# Fixes (instructor solution)

| # | Bug | Cause | Fix | Where |
| --- | --- | --- | --- | --- |
| 1 | Wrong month | `getMonth()` counts from 0 (January = 0), but the code compared it with the month number from `"2027-01"` (1). January's filter matched February. | Compare the date text's `"YYYY-MM"` prefix with `startsWith`. No `Date` objects, so no time-zone surprises either. | `src/store.ts`, `listExpenses` |
| 2 | Weird total | HTML forms send every value as text. `amount` was stored as `"6"`, and `total += "6"` joins text instead of adding numbers. | Convert with `Number()` on the server and reject anything that isn't a positive number. Totals are rounded to cents. | `src/app.ts`, `POST /api/expenses`; `src/store.ts`, `summary` |
| 3 | Deletes the wrong thing | `splice(id, 1)` uses the id as an array position. Expense 2 is at position 1, so position 2 (expense 3) was removed. | Find the position with `findIndex` first. | `src/store.ts`, `deleteExpense` |
| 4 | New expenses don't show up | The form handler called `fetch` without `await`, then called `load()` right away, before the server had saved the expense. | `await` the request, show the server's error if there is one, then `await load()`. | `public/app.js`, submit handler |
| 5 | Popup from a description | Rows were built with `innerHTML` and the user's description inside it, so HTML in a description ran as code (stored XSS). | Build rows with `createElement` and `textContent`, which always treat text as text. | `public/app.js`, `load` |

## Regression tests

`tests/regressions.test.ts` has one test for each server-side bug (#1, #2, #3). Each one fails on the original code and passes after the fix.

## Teaching notes

- **#4 and #5 have no automated tests** here, because they live in the browser. Use them to discuss when manual testing or browser tests (e.g. Playwright) are worth it.
- **#5 is the one AI often half-fixes.** A common first answer is to "sanitise" the description on the server with a regex. Push students to fix it where the text is rendered, with `textContent`.
- **#2's root cause is on the server**, even though the symptom is in the browser. Fixing only the frontend (`Number(amount)` before sending) still lets any other client store text.
