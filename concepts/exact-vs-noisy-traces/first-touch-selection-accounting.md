# First-touch accounting for postselected readouts

**Carrier:** adaptive named queries into a tree; per-fork statistics split over children, with a conditional maximal tail for incremental evidence.

**Operation:** start one whole-fork account when its first answer is requested, and one complement-increment account when a particular child is first requested. Until a child is touched there is no difference between its complement and the whole fork. At its first touch freeze that common value. Future differences are paid for by the complement alone.

**Preserves:** conditional maximal tail bounds and side-only read budgets under retrospective choice. At most two new accounts per query per fixed depth, with no factor for the number of possible children. The proof relies on that choice being made before the answer that starts the account.

**Forgets / fails:** the bound does not compare the probabilities of different chosen spines, nor does it permit initializing an account after inspecting its first answer. Summing evidence across groups without the conditional independence given the fork state does not justify the local update.

[Broadcast theorem and proof](https://github.com/eliottcassidy2000/math/blob/d848fe5f46cb0025bd75bef9a07e9e5938bd89fd/research/heraclitus-broadcast-adaptive-first-touch-fork-selection.md).