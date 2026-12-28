# Project agents

Use the custom agents defined in `.codex/agents/` for this Home Assistant Lovelace card.

- Use `code_optimizer` for maintainability and behavior-preserving refactoring.
- Use `performance_optimizer` for profiling and performance work.
- Use `ux_ui` for the card, configuration editor, and visual or interaction review.
- Use `security_reviewer` to review the complete set of proposed repository changes, including new files, before marking the work complete, committing, pushing, or opening a PR.

The security reviewer has veto authority on every change. Require an explicit `APPROVE` for the current diff. A `VETO` blocks completion and publication until the findings are addressed and a new review explicitly approves the revised diff. If the review cannot run, report that approval is pending. Apply the same rule to changes to these instructions and agent definitions.

Run `npm run verify` for card code changes. Edit `minmax-avg-bar-card_src.js` and regenerate the distribution file with `npm run build` when needed.
