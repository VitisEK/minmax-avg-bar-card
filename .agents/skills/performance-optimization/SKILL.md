---
name: performance-optimization
description: Profile and optimize the card's rendering, history requests, and resource lifecycle using reproducible measurements.
---

# Performance optimization

1. Choose a representative workload and metric. Examples include rapid Home Assistant state updates, multiple visible cards, long history ranges, and repeated attach and detach.
2. Establish the baseline with repeatable measurements. Inspect render frequency, request counts, history processing, timers, subscriptions, and retained resources as relevant.
3. Optimize the measured bottleneck. Preserve freshness, result ordering, statistics, and cleanup. Exercise configuration changes, stale responses, and disconnects when they affect the change.
4. Repeat the same measurements and report the workload, metric, before and after results, and what remains unmeasured. Use mocks when a live Home Assistant instance is unavailable.
