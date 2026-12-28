---
name: security-review
description: Defensively review any proposed repository change and issue a blocking verdict for unresolved security concerns.
---

# Security review

1. Establish exactly which tracked changes and new files are in scope. Inspect the surrounding code and the data flow from inputs to sensitive operations.
2. Check relevant trust boundaries, including Lovelace configuration, entity data, template rendering, Home Assistant service and WebSocket calls, credentials, dependency changes, and workflow permissions. For agent or skill changes, check tool access and instructions that could weaken review or expose data.
3. Use static inspection and safe verification. Keep the review read-only and avoid network or real-device actions.
4. Start with `APPROVE` or `VETO`. For each veto finding, give a file and line, the affected boundary, the concrete risk or evidence gap, and a defensive fix or check. Identify the reviewed scope so that the parent can ask for a fresh review after changes.
