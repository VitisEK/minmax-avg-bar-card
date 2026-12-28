---
name: code-optimization
description: Improve readability and maintainability of the Lovelace card while preserving existing behavior.
---

# Code optimization

1. Trace the relevant code from the card or editor entry point and locate existing helpers before refactoring.
2. Preserve accepted configuration, defaults, legacy saved settings, and fallback behavior. Keep the change local and prefer clear control flow and existing abstractions.
3. Modify the source file and rebuild the distribution file for code changes. Run `npm run check` and verify the affected behavior through the normal entry point where possible. After building, confirm that a repeat build produces the same file. The repository's `npm run verify` also compares the distribution file with Git, so report an expected diff during uncommitted code changes separately from build failures.
