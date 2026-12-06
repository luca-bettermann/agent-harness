# Tasks

<!-- After Matt Pocock's issue-tracker design (https://github.com/mattpocock/skills, MIT): one file says where tasks live, and every skill reads it. -->

Issues live as Markdown files in this folder. To use another tracker (Linear, GitHub Issues), tell `retro` and it rewrites this file.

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

- **Log**: comments, the `verify` report and `Promote:` lines go under `## Log`.
- **Start** sets `Status: in progress`; **close** sets `Status: done`; **retire** deletes the file, and the feature folder once it is empty. Git keeps the record.
