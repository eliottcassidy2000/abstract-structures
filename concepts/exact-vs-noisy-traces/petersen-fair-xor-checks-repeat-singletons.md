# Fair XOR checks on the six-bit Petersen register

Keep all six physical bits of the [two-fault Petersen register](https://github.com/eliottcassidy2000/abstract-structures/blob/f591222a41bcf8cc60cc7549b02feba2f51762d0/concepts/exact-vs-noisy-traces/projective-plane-petersen-flag-xor-vs-nonlinear-repair.md). A check must take each value exactly five times on the ten legal rows and must be an XOR of coordinates. Reports, including copies, are independently corruptible.

**Every fair XOR is a copy or a complement of a single physical bit.** The supports comprise a 2-(6,3,2) design: each coordinate lies in five rows, each pair in two. A single-coordinate XOR has five ones, while a two-coordinate XOR has six. A three-coordinate XOR has 15−2·6+4I ones, where I indicates whether that triple is one of the ten rows. This is three or seven, never five. All rows have weight three, so complementing the selection mask complements the answer; this covers sizes four through six. Thus only mask sizes one and five are fair.

Let d=2t+s+1 be the required distance and u=max(0,d−2). For coordinate i let r_i be its additional multiplicity. Every coordinate pair is a realized two-bit difference, so the constraints are exactly r_i+r_j≥u for all distinct i,j. Differences on four coordinates satisfy the required bound automatically by pairing up the coordinates (or just using their original distance when d≤2).

If u=2h, the fifteen inequalities summed give Σr_i≥6h, attained by making all r_i=h. If u=2h+1, either all r_i≥h+1 or the minimum r_i=a≤h forces the other five to be at least 2h+1−a. The resulting sum is at least 6h+5, attained by one h and five h+1. In particular two wrong reports cost 11 extra fair XORs: one coordinate gets one extra copy and the other five get two.

This sharpens the [balanced Boolean variant](https://github.com/eliottcassidy2000/math/blob/e5caf92dc81232952e2eb9332e077bd499da4d3b/research/cauchy-project-zeros-petersen-balanced-fault-columns.md), which allows arbitrary functions instead of XORs and needs just five checks for two faults. Fair XORs add no new linear information; they buy redundancy only.
