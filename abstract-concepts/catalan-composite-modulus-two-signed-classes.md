# Composite Catalan residues can require two signed classes

Start from the [prime-modulus signed cut](https://github.com/eliottcassidy2000/abstract-structures/commit/44c6d1280514071d8b929efc912b9fe034d48813), the [physical central-width lift](catalan-fibre-mass-residue-minimum-frustration.md), and the [bridge residue ledger](catalan-actual-edge-loss-bridge-transfer.md). We minimize the **number** of non-tight charts, not their summed edge deficits.

## Positive theorem: one class for prime powers; at most ω(q) in general

Let q be odd and W be the required total residue. In an optimal assignment, partition nonzero labels into opposite pairs. For each such class its signed imbalance is a_j, so W is a sum of a_j r_j. For each prime l dividing q where v_l(W)<v_l(q), choose one class with v_l(a_j)≤v_l(W); otherwise every term of the sum would have higher l-valuation. The gcd of q and the selected imbalances therefore divides W. Solve the resulting single linear congruence for the selected class values and set the others to zero. No edge can become newly non-tight: edges between distinct old nonzero classes, or between such a class and old zero, were already loose, and an old tight edge inside a class stays tight under common rescaling. An optimum uses at most one opposite pair per contributing prime; the prime-power case needs at most one.

## Counterexample with actual nearby widths at q=1155

Take q=3·5·7·11=1155 and W≡1. Build a connected bipartite shore from four complete bipartite blocks, each with both sides of size at least three. In pair i, give the detached block signed bipartition imbalance d_i and its anchor block imbalance −d_i; join them by one edge. Join the two anchors by one more edge. All bridges join opposite colors. Choose d1=−209 and d2=364. Modulo 3 and 5, their pairs of residues are (1,1) and (1,−1); modulo 7 they are (1,0), and modulo 11 they are (0,1).

With at most two loose edges each block remains connected through its tight edges, since its edge connectivity is at least three. Gauge the residues by bipartition sign so they are constant on each such block. Write s_i for the anchor values and t_i for the detached values. The mass is
```
W = d1(t1−s1)+d2(t2−s2).
```
The mod-7 and mod-11 reads force each inner bridge to be non-tight, so the bridge between the anchors is tight and s1=s2. Two loose edges are attained by s1=s2=0 and (t1,t2)=(1,45), since −209+364·45 ≡1 mod 1155.

Now suppose only 0,+r,−r were used. If the common anchor is zero, the two nonzero difference coefficients in units of r are independently ±1; if the anchor is ±r they have the same sign and magnitudes 1 or 2. Thus equal coefficients are killed modulo 5; opposite unit coefficients and unequal same-sign coefficients are killed modulo 3. In all cases the mass is divisible by 3 or 5, impossible. Hence three symbols cannot realize the optimum two on this shore. Conversely the displayed two values suffice. This is a genuine failure at a composite odd modulus, not an argument about fields of positive characteristic.

For each block use side sizes 3 and 3+|d_i| with the dictated sign. The shore is triangle-free, so the private-center page carrier adds no extra old shore triangles. At sufficiently large fixed total normalized width W≡1, the central-chamber width lemma cited above realizes all these residues with actual widths C times integers. This settles the physical lattice lift for this example in the chart model. It neither claims the same optimum for true edge-count loss nor either unrestricted Erdős #600 limit.

Archive cross-reads: [rational-jump CRT currents](https://github.com/eliottcassidy2000/math/blob/513476517759604b92c55e085b2b98a50a6466cb/01-canon/theorems/THM-2520-rational-jump-crt-dichotomy-and-delayed-owner-forcing.md) suggested keeping the independent local obstructions before aggregating; [the scale-sensitive anchored window](https://github.com/eliottcassidy2000/math/blob/8a9ee2bd75696a39229b62c824c044955d848df3/01-canon/theorems/THM-4151-scale-sensitive-first-window-odd-tail-lrc14-transfer.md) suggested transferring a marked finite pattern into a valid physical chamber without changing the obstruction; [least totient preimages](https://github.com/eliottcassidy2000/math/blob/4a94d10a8822ff04f7ee36c60d88276c7ffa0874/05-knowledge/results/conjectures_io_totient_inverse_low_valuation_20261129/README.md) shows why separate prime-layer charges constrain a claimed global replacement.
