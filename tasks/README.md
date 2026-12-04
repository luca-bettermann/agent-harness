# Tasks: local Markdown

<!-- The tracker file every skill reads, after Matt Pocock's issue-tracker design (https://github.com/mattpocock/skills, MIT). Using Linear? Replace this whole file with the Linear version at the bottom. -->

Issues live as Markdown files in this folder. Tasks are transient: an issue's file is deleted once its work is closed and promoted; Git history keeps the record.

## Conventions

- One folder per feature: `tasks/<feature>/`.
- One file per issue: `tasks/<feature>/<NN>-<slug>.md`, numbered from `01` in dependency order (blockers first), never one combined file.
- The issue id is `<feature>-<NN>`, for example `beam-03`. Branches and `verify/` folders use it: branch `beam-03-deflection-plot`, folder `verify/beam-03/`.
- Each file starts with:

  ```markdown
  # <NN>: <Issue title>

  **Status:** todo | in progress | done
  **Blocked by:** <NN>, <NN> (or "None")

  **What to build:** the end-to-end behaviour, from the user's side.

  - [ ] Acceptance criterion 1
  - [ ] Acceptance criterion 2
  ```

- Comments, the `verify` report and `Promote:` lines append under a `## Log` heading at the bottom.

## Operations

- **Publish** (`plan`): create the files in dependency order.
- **Read** (`implement`, `close`): read the file at the path or id the person gives.
- **Start**: set `Status: in progress`.
- **Close** (`close`): set `Status: done`.
- **Retire** (`close` or `promote`): delete the file; delete the feature folder once it is empty.
- **Next**: an issue can start when every issue it is blocked by is done.

---

## Linear version

To use Linear, replace this file with the block below and fill in your team.

```markdown
# Tasks: Linear

Issues live in Linear, team `<TEAM>` (<link to the team's board>). Agents reach it through the Linear MCP server; connect it once in your agent.

- **Publish** (`plan`): one Linear issue per issue, blockers first, with Linear's native blocking relation and the acceptance criteria as a checklist.
- **Read** (`implement`, `close`): the issue with its comments.
- **Start**: set In Progress; the branch is the issue's "Copy git branch name", and the issue id (e.g. `ENG-12`) names the `verify/` folder.
- **Close** (`close`): the pull request names the issue, so Linear's GitHub integration sets Done on merge; otherwise set Done.
- **Retire** (`close` or `promote`): archive the issue.
- **Next**: an issue can start when every blocker is Done.
```
