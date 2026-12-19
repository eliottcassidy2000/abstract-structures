# The joint prime-wheel test for a single Gilbreath impulse

Start with the [minimum-range one-pulse theorem](https://github.com/eliottcassidy2000/math/blob/51a5f2d7f73fb1d7c6b7715fe5cc361c96b64acf/research/littlewood-gilbreath-minimum-range-one-prime-impulse.md) and the [sharp longest-plateau fence](https://github.com/eliottcassidy2000/math/blob/accef75778f0a8348684632d6450ee7e140a1f5f/research/fermat-gilbreath-minimum-range-all-depth-prime-wheel.md). The new test compares the two progressions in the same residue chart. It is an exact admissibility screen, not a proof that admissible tuples occur consecutively or that Gilbreath holds.

Write the ordinary half-gap as b>0 and the exceptional half-gap as b+e>0. There are m prime positions before the exceptional gap and n after it (both include the positions adjoining the gap). At an odd prime l not dividing b, divide the offsets by 2b. The two arcs are
```
[0,m−1] and [m+e/b,m+e/b+n−1] in Z/l.
```
If max(m,n)≥l, one arc fills the wheel. If m+n<l, filling is impossible. In the remaining case max(m,n)<l≤m+n, put s=m+n−l. Then the wheel fills **exactly when** e/b belongs to {−s,…,0} mod l. Indeed the second arc must cover the full complement [m,l−1] of the first; if its first point is represented in [0,l−1], it must start no later than m and no earlier than l−n. If it wraps, its wrapped portion cannot cover the initial part of that complement unless its unwrapped part already does: the wrapped endpoint is strictly before the start. This gives the interval [l−n,m]. Full occupancy rules out an actual prime tuple all of whose prime positions exceed l. At l|b the offsets have at most two classes and never fill an odd wheel. Parity is automatic.

If l∤e in the joint case, the forbidden ordinary residues are exactly the s nonzero choices b=−e/k, k=1,…,s. So each joint wheel removes a precise fraction s/l, not simply a cap on the longer plateau. If l|e in the joint case, only b=0 mod l can survive. When l=m+n, a nonzero relative shift always saves an otherwise exhausted wheel.

## Sharp sign gap at depth seven, range two

A full eight-cell run at depth seven fixes the exceptional gap in the middle, with m=n=8. For primes above 13, b is a positive multiple of 105 from the previously known single-plateau constraint. The remaining nontrivial wheel primes are 11 and 13, removing respectively 5 and 3 classes of b for either e=+2 or e=−2. For e=−2, the multiples 105,210,315,420,525 all fail already at 11, but 630 passes both wheels. For e=+2 the first multiple 105 passes both. Thus the **wheel-admissible minima** for a longer or shorter exceptional gap are 105 and 630. At a fixed sign precisely 60 of the 143 b/105 residue classes pass; 7 pass both signs and 113 pass at least one. At each prime the two sign exclusions are disjoint because 2s<l. Larger primes see fewer than l positions and cannot be exhausted. This is not a consecutive-prime witness.

Direct replay checked 96,190 circular arc configurations over odd primes up to 31, and checked both signs over all CRT classes in the example.

## Archive prompts
- [Merged metagraph edge fibers](https://github.com/eliottcassidy2000/math/blob/63f756a225eac7495fe1bb84914a4fabdc3c114d/05-knowledge/results/merged_meta_invariants_s194.out): the near-bijection ratio needs the actual edge-to-tiling multiplicity. Here the two arc lengths alone omit their relative translation.
- [One-replacement runner rigidity](https://github.com/eliottcassidy2000/math/blob/050a666f93af7d4c9a26be51fccd6cf93984d89a/01-canon/theorems/THM-1220-n14-unique-non-rigid-case.md): changing one gap likewise leaves almost all local spacings intact but shifts every position on one side; a small perturbation of a tape need not be a small perturbation of the marked wheel.
- [Unit-rhombus interface](https://github.com/eliottcassidy2000/math/blob/18298e9a0ab807f39e13537faeb50744d059c792/05-knowledge/results/unit_rhombus_interfaces_20261011c.md): two independent-looking missing bits have a coupled feasibility constraint when the same four positions are retained. The two progressions share one wheel, not two freely chosen start phases.
