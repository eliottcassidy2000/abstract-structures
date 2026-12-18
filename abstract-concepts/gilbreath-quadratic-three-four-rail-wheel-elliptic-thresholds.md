# The exact wheel thresholds for three and four quadratic rails

The [infinite binary-decorated quadratic corridors](https://github.com/eliottcassidy2000/abstract-structures/blob/fdc9b36522b6d3db89ae0eeeb5b3d0522673b248/abstract-concepts/gilbreath-quadratic-binary-site-infinite-admissible-plateaus.md) exploit that two translates of the square residues miss an element at every prime p≥7. For three and four distinct translates, the exact last exceptions are **17** and **103**, respectively. Thus at every prime p≥19, any three translates miss a residue; at every prime p≥107, any four do. The last covering examples are {0,3,6} at 17 and {0,1,46,56} at 103. Distinctness is not needed for the upper assertions: collisions only remove translates.

These are statements about residue sets, not about actual prime runs or the existence of a suitable constant folded row for every quadratic packet. For any common nonconstant quadratic and several additive offsets, completing its square at a prime not dividing its leading coefficient reduces the coverage question to these translates, up to a common affine change. A common factor absorbing the finite exceptional primes therefore produces infinite wheel-admissible corridors with three or four quadratic rails, even if the choice of rail is arbitrary.

## The missing-site formula is an elliptic trace plus a Paley incidence correction

Let χ be the quadratic character extended by zero, and let a_i be distinct centers. The missing elements are those x for which all χ(x−a_i)=−1. Let C_r=Σ_i ∏_(j≠i)(1−χ(a_i−a_j)). Subtracting C_r is essential: without it roots are counted with fractional weight. The standard two-shift sum of χ is −1; expanding the product gives:

* For r=3, **8N=p−3+t−C_3**, where t is the Frobenius trace of y²=∏_(i=1)^3(x−a_i).
* For r=4, **16N=p−7+Σ_T t_T−t_4−C_4**. Here T runs over the four centered triples and t_4 is the Frobenius trace of the smooth projective model of the monic quartic. The quartic has two rational points at infinity, so its character sum is −1−t_4. Each curve is genus one with a rational point, so [Hasse's bound](https://math.mit.edu/classes/18.783/2019/LectureNotes8.pdf#page=1) applies directly.

If p≡3 mod 4, at most one center can have every incident difference nonsquare (two candidates would give both χ(a_i−a_j)=−1 and its negative). Thus C_r≤2^(r−1). For p≡1 mod 4, C_r≤r·2^(r−1). The triple formula now guarantees N>0 for p≡3 mod 4 and p≥19, and for p≡1 mod 4 and p>25. The quartic formula and five Hasse traces guarantee N>0 for p>169 in either parity (in fact the directed case needs p−15−10√p>0 instead of p−39−10√p>0). Only a small finite arithmetic replay remains; no extrapolation from the examples is used.

## Exact finite checks

Normalize a_1=0 by translation and enumerate increasing remaining centers. For triples through 25 the primes at which a cover exists are 3,5,7,11,13,17 (at 3 all three residues are allowed as centers). The counts with 0 included are 1,6,12,15,15,12 respectively; none exists at 19 or 23. For four **distinct** centers the covering list through 169 is exactly:

```
p : number of covering sets with 0 included
5:4, 7:20, 11:100, 13:160, 17:296, 19:348, 23:440, 29:532, 31:500, 37:564, 41:460, 43:280, 47:184, 53:312, 59:232, 61:160, 73:72, 103:68
```

A replay can build one bit mask S_a of residues a+x² mod p for every a, then OR the three or four selected masks and compare to the all-ones word. Loop over each odd prime up to the respective finite Hasse cutoff and test every subset containing 0. This also verifies that the displayed centers at 17 and 103 really cover; the prime 3 cannot have four distinct centers, but allowing repetitions then falls under the triple list. All counts are about sets with center 0, not equivalence classes under affine transformations.

For a concrete corridor design with at most four rails, multiply the entire quadratic and all level offsets by the product of the small covering primes, adding a positive starting offset if desired. Those primes see only one residue. Every other odd prime is safe by the exact lists and the character bound. Ensuring monotonicity is separate but routine for a quadratic with positive leading term and bounded additive offsets, by starting sufficiently far out. This places no upper bound on actual prime runs and does not assert any prescribed Gilbreath plateau.

The [Paley(7) two-Fano geometry](https://github.com/eliottcassidy2000/abstract-structures/blob/3db5ad7e803d832dc84e00f0b58d2431c1f1a786/abstract-concepts/paley-two-fano-shores-shared-witt-collision-quotient.md) suggests distinguishing directed incidence from mere cardinality: here the correction is exactly an all-nonsquare incident vertex. The [Mazur full-level versus generator atlas](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/05-knowledge/results/mazur_integral_torsion_lifts_and_petersen_richelot_20261209.md) similarly emphasizes the difference between a point count and marked torsion: the cubic trace here comes from a curve with three rational roots, but it is not sufficient without C_r. The [affine CRT permutohedron](https://github.com/eliottcassidy2000/abstract-structures/blob/0a226cb259ec7a01a9f090275bb9bb363b582889/abstract-concepts/gilbreath-four-level-wheel-permutohedron-and-small-prime-cylinders.md) shows why replacing a linear trend by a quadratic changes the entire wheel mechanism, rather than merely tweaking a bound.
