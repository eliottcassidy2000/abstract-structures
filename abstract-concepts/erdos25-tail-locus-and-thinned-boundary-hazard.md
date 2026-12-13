# The late-cylinder locus and the exact boundary of a thinned Erdős #25 board

Combine [the canonical startup boundary measure](https://github.com/eliottcassidy2000/math/commit/f918db2b05a5d85ddfacab1e490e42313c3cceaa) with [escaped witness multiplicity](https://github.com/eliottcassidy2000/math/commit/07a804dc2a4f85aee75205ccc3e7e3a1d9fcb7de) and [the virtual-envelope example](https://github.com/eliottcassidy2000/abstract-structures/commit/ce117bb11d53a48debab22eb04ee7063241efbe4). This is a topological localization and a sufficient criterion, not a proof of [unrestricted #25](https://www.erdosproblems.com/25).

Let C_i be the full residue cylinders, μ Haar on the profinite integers, W(x) the total number of C_i containing x (possibly infinity), and
```
L_K = closure(union_(i>K) C_i),       L = intersection_K L_K.
```
The late locus L can extend *inside* the open union. It retains a mark the boundary of the full union alone misses.

**Deterministic finite-count bound.** Let W_K be the first K visible marks and V_X(n) the full activated count at n≤X. For fixed M,K the event W_K≤M and V_X>W_K lies, aside from finitely many points depending on the early activation delays, in the closed set L_K∩{W_K≤M}. The empirical integers converge weakly to Haar for natural or logarithmic averaging, so its upper average is at most μ of that closed set. Both factors decrease with K; the limit upper bound is μ(L∩{W≤M}). This proves, in particular, that if μ(L∩{W<∞})=0 then the escaped-witness obstruction is absent, every finite active-count distribution converges to its Haar value, and the count-infinity mass is handled by letting M increase. The same proof holds inside each clopen chart. For the finite-count claim, approximate by W_K; discrepancies of a fixed j test are contained in the escape event with M=j, while μ(W_K=j) tends to μ(W=j).

**Exactly what independent random thinning makes into a boundary.** Keep rule i independently with probability p_i∈[0,1]. Define the deterministic hazard locus L_p by requiring, for every clopen neighborhood V of x, that
```
sum_{i:C_i meets V} p_i = infinity.
```
Almost surely the late locus of the kept board is exactly L_p. In each of the countably many clopen charts the ordinary Borel–Cantelli lemmas give infinitely many kept cylinders meeting the chart iff its sum diverges. Outside the kept late locus a neighborhood meets only finitely many kept cylinders; finite unions of cylinders are closed. Thus if Ω_p is the kept full union, its boundary is exactly L_p ∖ Ω_p, almost surely. Consequently
```
E μ(boundary Ω_p ∩ B) = ∫_(B∩L_p) prod_{i:x∈C_i}(1−p_i) dμ(x)
```
for every clopen B, by independence and Fubini. For a constant p∈(0,1), L_p=L and the integrand is (1−p)^W, with infinity contributing zero. It follows that null boundary for almost every constant-p thinning, for any one such p, is equivalent to μ(L∩{W<∞})=0. The same condition then works for every constant p separately. In particular, if W=1 on a positive-measure part of the late locus, ordinary thinning exposes exactly a (1−p) fraction of that part in expected boundary measure, even though all of it was already covered in the unthinned union.

Boundary mass is an upper bound on a possible startup defect, not its value. In particular the dense thin virtual-envelope example still has zero defect. The positive product on a late locus therefore does not construct a counterexample. What remains is an arithmetic constraint on which part of that boundary is actually visited by sufficiently many first hits.

Archive cross-reads: [finite-support relation mass](https://github.com/eliottcassidy2000/math/blob/56b6416b2da1507f237ccc967597e4368baccf3c/01-canon/theorems/THM-935-composition-trichotomy-exhaustion.md) suggested separating a finite-prefix observer from tail events it cannot see; [Collatz Pascal boundary flows](https://github.com/eliottcassidy2000/math/blob/b92c07a9bd5a8680e86d017377f303b796df275e/05-knowledge/results/collatz_pascal_boundary_leaf_section_20261005.md) suggested retaining the whole boundary mass rather than just its scalar total; [one-apex thin readers](https://github.com/eliottcassidy2000/math/blob/41d20d7a9cff0decd23820ed7866166eb41bdf7a/05-knowledge/results/chanpak_eight_split_20261117/THIN_READERS.md) gives a separate example where the covered subfamilies, not a global count of inputs, control what a projection can detect.
