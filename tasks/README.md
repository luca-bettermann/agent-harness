# Tasks

<!-- After Matt Pocock's issue-tracker design (https://github.com/mattpocock/skills, MIT): one file says where tasks live, and every skill reads it. -->

Issues live as Markdown files in this folder, which suits one person. For a team, tell `retro` which tracker you use and it rewrites this file (see the README).

- **One file per issue**: `tasks/<feature>/<NN>-<slug>.md`, numbered from `01`, blockers first. The issue id `<feature>-<NN>` (e.g. `beam-03`) names its branch (`beam-03-deflection-plot`) and its folder `verify/beam-03/`.
- **Each file**:

  ```markdown
  # <NN>: <Issue title>

  **Status:** todo | in progress | done
  **Blocked by:** <NN>, <NN> (or "None")

  **What to build:** the end-to-end behaviour, from the user's side.

  - [ ] Acceptance criterion 1
  - [ ] Acceptance criterion 2

  ## Log
  ```

- **Log**: entries go under `## Log`, each starting with its kind in bold: **Checks**, **Verify**, **Outcome**, or a comment.
- **Commit and push** every change to a task file with the step that makes it.
- **Start** sets `Status: in progress`; **close** sets `Status: done`, which means ready for `promote`; **retire** (by `promote`) deletes the file, and the feature folder once it is empty. Git keeps the record.
