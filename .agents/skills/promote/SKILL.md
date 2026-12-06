---
name: promote
description: Go through the Done issues and personal notes, move what lasts into docs/ so each fact has one home, and retire every issue and note you went through.
disable-model-invocation: true
---

# Promote

`docs/` is the team's long-term memory, so it holds only what lasts, each fact in one place. Promote also ends closed work: every issue it goes through is retired, whether anything of it lasts or not.

1. **Pick what lasts**, reading every Done issue (its outcome and log) and the notes in `docs/personal/` the person names. Across them, look for:
   - a **result**, with the commit or run it came from;
   - a **decision**, with its reason and the options it ruled out;
   - a **source** (paper, data sheet), saved unchanged in `docs/raw/`.

   Often nothing of an issue lasts; then it is only retired. Related items from several issues go onto one page.
2. **Find its home.** Search `docs/` for a page on the topic and extend it; create a new page only when none fits.
3. **Write it short**: what is true, why, and a link to the commit or result that shows it (the issue is retired next). Link related pages with `[[wikilinks]]`.
4. **Index a new page** in `docs/index.md` with one line.
5. **Retire** every issue you went through, as `tasks/README.md` describes, and delete the personal notes you used.
6. **Commit and push** to `main`; where `main` is protected, open a pull request.

Done when every fact that lasts sits on exactly one page that `docs/index.md` reaches, and every issue and note you went through is retired.
