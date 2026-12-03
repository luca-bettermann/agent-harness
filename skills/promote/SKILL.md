---
name: promote
description: Move a lasting result, decision or source into the team's knowledge vault. Use for each Promote line of a closed issue, when a personal note is ready to share, or when asked to promote or document something.
---

# Promote

Knowledge is the team's long-term memory, so it holds only what lasts, each fact in one place.

1. **Pick what lasts**:
   - a **result**, with the commit or run it came from;
   - a **decision**, with its reason and the options it ruled out;
   - a **source** (paper, data sheet), saved unchanged in `knowledge/raw/`.

   The process and the discussion stay in the issue.
2. **Find its home.** Search `knowledge/` for a page on the topic and extend it; create a new page only when none fits.
3. **Write it short**: what is true, why, and a link to the issue or commit that shows it. Link related pages with `[[wikilinks]]`.
4. **Index a new page** in `knowledge/index.md` with one line.
5. **Remove the copy** it came from, such as the note in `knowledge/personal/`.
6. **Commit and push.**

Done when the fact sits on exactly one page, `index.md` reaches that page, and no other copy remains.
