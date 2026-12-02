## Our additions

- **Gates:** load `engineering` and carry its Gates rule in full in the Standards prompt. A new or changed gate in the diff without a cited ruling is a hard Standards violation; a stop the reviewer wants is a question to the operator.
- **Proof first:** the Spec axis first checks that the issue carries proof of every acceptance criterion. Work without it goes back to its builder unreviewed.
- **Kept behavior:** for a refactor, the Standards axis compares old against new on each kept-behavior row of the issue (`engineering`, Kept behavior).
- **Readable messages:** the Standards axis checks each message a person reads in the diff against `engineering`, Readable messages; an id, hash or raw field path in the visible text is a Standards violation.
