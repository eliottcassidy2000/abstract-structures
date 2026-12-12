# Two-step staircase growth and the obstruction to adjacent power blocks

Two separate exact meanings of "the same growth": an L and two diagonal layers are isomorphic as boundary graphs, but not as extensions of the old staircase; and adjacent balanced power blocks share a centered equation, but the integer equality stops at power two along the proposed growing family.

## 1. Add an L, or add twice at the hypotenuse

Write Δ_m={(i,j):i,j≥0, i+j<m}, including its side-adjacency graph. Grow to Δ_(m+2). Keeping the old Δ_m at the origin leaves the two layers of coordinate sum m and m+1. Keeping the same Δ_m translated by (1,1) leaves the two coordinate axes. Both shells have 2m+3 cells. The L is a path, and the two diagonal layers form a zigzag path of the same length. Coordinate transposition reverses either path, so the shell correspondence respects the reflection: exactly its middle cell is fixed. In tournament order this is the move n→n+2 on the fixed-Hamilton-spine chart Δ_(n−2), preserving the two order-parity towers.

The correspondence emphatically does not preserve the interface to the old cells. Number the path from an endpoint, using indices 0,…,2m+2 and m≥1. For the L, each cell touches one old cell except the two tips and the corner (index m+1), which touch none. For the diagonal zigzag, even indices touch none; odd indices touch two, except the first and last odd indices which touch one. Both have the same total 2m attachments; their cell-by-cell contact counts have ℓ¹ distance 4 floor(m/2), invariant under reversal of either path. Thus for m≥2 no shell isomorphism extends compatibly with the old-cell sets. The center's contact type depends on m's parity, not merely on the number of new bits. The ℓ¹ discrepancy divided by m tends to 2, so the distinction does not wash out as the staircase grows.

The archived [two staircase coordinates](https://github.com/eliottcassidy2000/math/blob/536eea2ac430b1e9766359d1f20490a98d98c0e6/07-reflections/perpendicular-line-families.md) motivate keeping this boundary mark.

## 2. When re-registering two planar shores first makes them nonplanar

Glue two r-vertex paths by an arbitrary perfect matching. Identity registration gives a planar ladder. Every glued graph is subcubic (maximum degree three), so its Kuratowski obstruction can only be a subdivision of K_(3,3), not a subdivision of K_5. This is a precise role for the two nonplanar graphs, not a planar-dual identification. For background on the distinction between these obstructions see [Bokal et al., embeddings of the two Kuratowski graphs](https://doi.org/10.1016/j.dam.2023.05.018).

The sharp threshold is r=5: for r≤4 there are at most four degree-three vertices, too few to be the six branch vertices of K_(3,3). With five vertices per shore, reverse just the two end matches of the identity registration. Suppressing the four degree-two endpoints gives K_(3,3). More precisely exactly **16 of the 120** five-port matchings are nonplanar. The three interior vertices of each shore form a two-edge path, and their middle vertices must occupy opposite bipartition classes (otherwise the six branches would split 4 and 2). The two middle vertices must therefore match directly: a route to either far-shore end group would meet a vertex of the wrong color. The other ports consist of two endpoint groups of size two on each shore, each collapsing onto one branch vertex. Each left group must match once to each right group, giving two choices for each of the four groups, hence 16. Conversely exactly those choices yield K_(3,3). Exhaustively replayed all 120 permutations.

For the degree-two Moore comparison, C_(2d+1) attains the degree-two diameter-d bound (one root plus at most two vertices per distance layer); C_(2d) leaves one slot empty because the antipodal layer has a single vertex. An odd cycle can be a planar unit-distance graph and requires three colors, while its bipartite double cover C_(4d+2) is two-colorable. So parity matters already in planar unit-distance geometry; the nonplanarity threshold above concerns a marked gluing graph, not a Hadwiger–Nelson lower bound. The related [order-27 degree-two Moore archive](https://github.com/eliottcassidy2000/math/blob/75d913e4de539e4a9b2ef810d1b2d10edf06be98/05-knowledge/results/littlewood_27_moore_cycles_pythagorean_rotation_elliptic_table_20261212.md) gives Pythagorean and elliptic realizations. Bipartite sheet switching records parity of a walk, not the order of a Collatz parity word or its descent.

## 3. Why adjacent positive powers stop at squares in the proposed growing family

Let the two consecutive blocks be x−h,…,x and x+1,…,x+h. Put q=h(h+1) and take exponent d. Their equality is exactly
```
x = d q + 2 Σ_(j≥1) binom(d,2j+1) S_(2j+1)(h) / x^(2j),
S_s(h) = 1^s + … + h^s.
```
This just subtracts the symmetric pairs around x, keeping the unmatched center x^d. The right side is decreasing (or constant) for positive x, hence there is one positive balance point. For d=1 and 2 the tail is absent, so x=q or x=2q. The starts are h² and h(2h+1), giving the exact linear and square examples. For d=3 the equation is x=3q+q²/(2x²); it lies strictly between 3q and 3q+1 at every h, so no positive adjacent cube balance exists.

**Uniform high-degree obstruction.** For d≥3 put c_d=(d−1)(d−2)/(12d). The real balance x=dq+δ satisfies
```
c_d−2c_d²/(dq) < δ < c_d.
```
The first correction is c_d/(1+δ/(dq))² because S_3=q²/4. To prove the upper bound, at x=dq+c_d put u=c_d/(dq)<1/24. Each next correction term is at most R times its predecessor, where R≤(d−3)(d−4)h²/(20x²)≤(3/5)u; if there is no next term take R=0. This follows from the binomial ratio and S_(s+2)≤h²S_s. Since (1−R)(1+u)²>1, the entire tail at this x is less than c_d. Monotonicity proves the upper bound. The retained first correction and (1+u)^(-2)>1−2u prove the lower bound.

Now c_d=(d−3)/12+1/(6d), whose fractional part is at least 1/(6d). If h=d−1, then q=d(d−1) and the lower-bound error is less than 1/(72(d−1)), strictly smaller than that fractional part. The real balance therefore lies strictly between dq+floor(c_d) and the next integer. **No d-term versus (d−1)-term adjacent consecutive identity exists for any d≥3.** More generally the argument rules out adjacent solutions once q≥12c_d², and if d≤14 it rules out every h≥1 because 0<c_d<1. Exact big-integer sign checks for the growing family d=3,…,110 agree with the proof.

This does not rule out the growing family with freely chosen bases. For instance 1³+5³+9³=7³+8³=855, and 2⁴+3⁴+5⁴+12⁴=4⁴+9⁴+11⁴=21458. The adjacent family must break, not the unrestricted search. The archive's [power-sum triangle and cubic break](https://github.com/eliottcassidy2000/math/blob/e908f9b65d49d5b510e41a914f7c7efd6bd9a5ce/07-reflections/the-third-figurate-triangle-power-sums-moser-and-the-two-plus-ones-deathstar-S59s.md) concerns a different array; the shared mechanism here is that centering deletes every even correction, and the first surviving odd correction pushes the lattice balance off the integers.
