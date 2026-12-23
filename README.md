# [TICKET-W16] Kharash: fix the bug reports

**Client:** Kharash, a small expense-tracking app
**Week:** 16 · **Time box:** Session 1 (in class), then finish before Session 2

## Context

Kharash launched last month. Users have sent in five bug reports and the original developer has left. You've inherited the code. Use Claude (and Claude Code, if you have it set up) to find and fix every bug, and add tests so none of them come back.

## The bug reports

> **#1 — Wrong month.** "I picked January and it showed my February expenses. Picking February shows nothing."

> **#2 — Weird total.** "I added a $6 lunch and now my total says $064.5. That's not a number."

> **#3 — Deletes the wrong thing.** "I deleted my bus pass and my electricity bill disappeared instead."

> **#4 — New expenses don't show up.** "When I add an expense, nothing happens. If I refresh the page, it's there."

> **#5 — Popup from a description.** "My cousin added an expense called `<img src=x onerror=alert('hi')>` as a joke and now a popup appears every time I open the app. Is this safe?"

## What to do

For each bug:

1. **Reproduce it** in the browser and write down the steps.
2. **Find the cause.** Ask Claude to explain the relevant code, but read it yourself too. Point to the exact line.
3. **Fix it** with the smallest change that solves the real problem, not just the symptom.
4. **Add a test** that fails before your fix and passes after (for the server bugs: #1, #2, #3).
5. **Write it up** in `FIXES.md`: the cause, the fix, and how you found it.

## Acceptance criteria

- [ ] All five bugs are fixed
- [ ] At least one new test for each of bugs #1, #2 and #3, and `npm test` passes
- [ ] The server rejects amounts that aren't positive numbers
- [ ] `FIXES.md` explains each bug's cause and fix in your own words
- [ ] An AI log in `FIXES.md`: what you asked Claude, and one place where its first answer was wrong or incomplete

## Definition of done

- [ ] All acceptance criteria met
- [ ] One commit per bug, with a message like `fix: #3 delete removes the expense by id`
- [ ] Pushed to your fork on a branch, with a pull request open

## Getting started

```bash
git clone https://github.com/<you>/seeded-bugs-starter.git
cd seeded-bugs-starter
git switch -c my-fixes
npm install
npm run dev      # app on http://localhost:3000
npm test         # the existing tests pass; that doesn't mean the app works
```

## How the code is laid out

```
src/
├── server.ts    # starts the server
├── app.ts       # API routes: /api/expenses and /api/summary
└── store.ts     # in-memory data and the logic: filter, add, delete, summary
public/
├── index.html   # the page
├── app.js       # browser code: loads data, handles the form and delete buttons
└── style.css
tests/
└── api.test.ts  # a few tests (they all pass)
```

## Working with Claude on this

- Give it context: paste the bug report **and** the code you think is involved. "Here's the bug report, here's store.ts. What could cause this?"
- Ask it to explain before it fixes: "Explain why this happens. Don't change any code yet."
- With Claude Code, start in plan mode and ask for a plan for one bug at a time. Review every diff before you accept it.
- Run the tests yourself. Don't trust "this should fix it".

## Resources

- [Claude Code docs](https://code.claude.com/docs/en/overview)
- [Prompt engineering overview](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview)
- [MDN: Date.prototype.getMonth()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMonth)
- [OWASP: Cross-site scripting](https://owasp.org/www-community/attacks/xss/)
