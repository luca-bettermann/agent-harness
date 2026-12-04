---
name: promote
description: Move a lasting result, decision or source into the team's documentation in docs/, from a closed issue's Promote lines or a personal note, so each fact has one home.
disable-model-invocation: true
---

# Promote

`docs/` is the team's long-term memory, so it holds only what lasts, each fact in one place.

1. **Pick what lasts**, from a closed issue's `Promote:` lines or a note in `docs/personal/`:
   - a **result**, with the commit or run it came from;
   - a **decision**, with its reason and the options it ruled out;
   - a **source** (paper, data sheet), saved unchanged in `docs/raw/`.

   The process and the discussion stay in the issue.
2. **Find its home.** Search `docs/` for a page on the topic and extend it; create a new page only when none fits.
3. **Write it short**: what is true, why, and a link to the issue or commit that shows it. Link related pages with `[[wikilinks]]`.
4. **Index a new page** in `docs/index.md` with one line.
5. **Retire the source**: delete the personal note or the closed task file in `tasks/`, or archive the Linear issue.
6. **Commit and push.**

Done when the fact sits on exactly one page, `docs/index.md` reaches that page, and its source is retired.
