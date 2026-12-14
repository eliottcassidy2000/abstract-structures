# Sparse Pascal audits on irregular Boolean ideals

**Objects and map.** A parity tape on a Boolean lower ideal I is sent by the XOR zeta/ Pascal transform to named left-edge observations. The same triangular transform inverts it. At ordinary width N the masks are 0 through N−1, with no power-of-two hypothesis.

**Preserved quantity.** If a bank omits output j, the inverse of that unit output weighs exactly the number u(j) of its supersets in I. The invisible-input code has distance equal to the least of these weights over omitted outputs. Thus a k-sparse all-even guard demands the rows with u(j)≤k, and a fixed recovery bank demands u(j)≤2k. An exact adaptive gate cannot avoid any mandatory row on the all-even transcript.

**Proof move.** Choose a maximal nonzero omitted coefficient, then sum over its disjoint subcubes. This is a local derivative in the inverse polynomial, not a parity-only assertion about integer heights. On the full cube these are Reed–Muller monomial checks.

**Loss/sidecar.** Height cap and actual sparse defect bound are independent. [The cap-two front card](https://github.com/eliottcassidy2000/abstract-structures/commit/90ad63ed54a83c21fe30e900de4178decedf39a8) adds a divided XOR once the gate is certified. The [dyadic hidden forecast card](https://github.com/eliottcassidy2000/abstract-structures/commit/28cbf937a93880d4e86cf165e3ef1a29ba878775) prices finite predictive state instead of raw defect detection. A fixed odd-modulus wheel alone cannot certify sparse mod-4 prime class switches, since CRT allows arbitrary parity lifts; consecutive-prime incidence is an extra condition.

[Proof and runnable replay](https://github.com/eliottcassidy2000/math/blob/abb879e4ad524547f97b9e569f167ac2573524dd/research/ramanujan_gilbreath_sparse_pascal_audit_downsets_20261214.md).

**Adaptive noisy reads.** With N>0 mandatory rows, L total wrong replies and E marked erasures, the exact adaptive worst case is N(L+1)+L+E queries. Stop each row once one bit has L+1 votes; charge all losing votes across rows to the shared budget. For sharpness follow the clean all-zero path to its last mandatory row to reach L+1 samples, then spend all erasures and lies there. The zero tape and that row's inverse unit tape remain indistinguishable until one further answer. This saves (N−1)(L+E) queries relative to the fixed schedule. [Proof and minimax replay](https://github.com/eliottcassidy2000/math/blob/108170a35fb759aae93f9129403ec1625cbb3feb/research/gilbreath_adaptive_noisy_sparse_pascal_audit.md).
