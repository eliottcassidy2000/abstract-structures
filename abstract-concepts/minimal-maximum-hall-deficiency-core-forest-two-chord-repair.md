# Minimal maximum-deficiency Hall core and forest chord repair

**Proved scoped theorem.** [Proof and tests](https://github.com/eliottcassidy2000/math/blob/64d6def2bf52746378c6844bedc0b153c7714ab2/research/weil-erdos151-forest-hall-core-descent-two-demand-repair.md). [Deterministic replay](https://github.com/eliottcassidy2000/math/blob/31436cf22e784192d5fd3f067caf47a5f676f554/research/code/weil-erdos151-forest-hall-core-descent-replay.js).

Carrier: forest seed, component slots, unhit original maximal cliques. Internal demands are eligible for their block because the tree common-neighbor property implies one safe chord; private pairs may be postponed.

Supermodular deficiency f(X)=|X|−|N(X)| gives unique minimal maximum-deficient K and universal f(X)≤f(X∩K). Alternating reachability from unmatched demands computes K. Adding any crossing edge in K merges blocks and removes at least one core demand; each surviving deficiency can increase by at most one but old f≤δ−1, so δ never increases. When K has no crossing demands it consists of all internal demands in its marked blocks, at least two per affected block. Hitting those internal demands eliminates every remaining external deficiency.

Two wholly internal original maximal cliques can always be hit simultaneously by safe chords in a forest: all conflicting choices would force their safe menus to be singletons; then unique safe chords and maximality imply contradictory tree parity. This repairs every terminal block of size two demands. Sampled tests through order14 found just five residual cores among 13,570 initially deficient hosts; four size-two and one size-three, all repaired by explicit chord search. No claim of exhaustive all-order success.

Cross links in note: graceful forest crossing-edge exchange, P11 marked Hall blocker, cyclic attachment Helly. Next prove or refute three-demand extension and tie bounded-radius partial-pinch private corners to actual core slots. Unrestricted #151 remains open.
