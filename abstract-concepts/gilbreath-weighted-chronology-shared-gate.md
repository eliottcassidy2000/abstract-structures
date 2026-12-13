# Shared gate for weighted chronology edits

Fix the hot order and one original schedule. Set nonnegative, direction-specific prices per crossing, several separate upper budgets, and hard time windows. Clamp the original schedule to the monotone-tightened windows. Moving toward that common schedule lowers every budget account, so the integer fold heights still fill one parity shelf. The prefix argument uses *at-most* budgets.

**Small failures.** Exact spent cost can leave {0,4} without 2. Two radius-one balls with different centers can also have intersection heights {0,4} without 2. So changing the center and changing the bound to exact cost both destroy the compression.

Cross-read [marked Young-area toll](../concepts/guarded-computation/gilbreath-marked-toll-young-cut.md); the common reference is essential here. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/d2e4d50130d46027c916e3210711385167caaf97/research/gilbreath_chronology_weighted_shared_gate_erdos_20261213.md).
