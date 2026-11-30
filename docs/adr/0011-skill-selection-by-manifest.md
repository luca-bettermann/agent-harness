# The installer selects upstream skills by manifest

Work reaches agents through conversation, so agents start most skills themselves. Upstream marks 16 skills `disable-model-invocation: true`, which hides them from agents. `engineering/skills.conf` lists which of them the installer drops and which it frees (the flag is removed from the installed copy). `upstream/` stays untouched, so a subtree pull cannot undo the choice.

Dropped: `grill-me` and `grill-with-docs` (covered by `grilling` and `domain-modeling`), `ask-matt`, `setup-matt-pocock-skills`, `teach`, `to-questionnaire`, `wait-what`. Supersedes the "all upstream skills are installed" sentence of 0008.
