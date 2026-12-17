# Increasing tangent runs: exact launch counts and the two-sign threshold

The [decreasing-step mass](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fca0b2cf43b6acbf4795811781fd78ab7bcebe3b/sources/project03-tangent-offset-sharp-measure-constant.md) forgets the start once the offset is accepted. Here retain the start, and compare both signs at the **same** primitive step. This is a shrinking-target rotation calculation, not a classification of the Lean rotation or a global shtuka construction.

Fix irrational α and h(n)>0 with n h(n)→τ>0, restricting n to a fixed tail with h(n)<1/4. Take a sequence of primitive approximants p/q with qα−p=e>0 and c=qe→0. Set L=⌊a/√c⌋, a>0, and k=τ/a². An increasing-sign run has 0<nα−β mod the signed principal branch<h(n) at each of the L times, and a decreasing-sign run reverses the sign of the representative. Write M_q(β) for the number of increasing-sign starts. Then:

* The measure of offsets with an increasing-sign start is (2a(k−1)_+ + o(1))√c. For k<1 there are eventually no such offsets.
* The mean number of increasing-sign starts over the whole circle tends to a²(k log k−k+1) when k>1, and to 0 when k≤1.
* The measure supporting **both signs** at the same q and L is (a(k−2)_+ + o(1))√c. For k<2 there are eventually no such offsets. For k>2 the runs necessarily use the same start residue mod q, but cannot overlap in their progression indices. The sharp two-sign coefficient for length is √(τ/2), versus √τ for increasing alone and 2√τ for decreasing alone. These leading-order results make no assertion of eventual existence at the critical equality.

## The lift with its start retained

For a start n≡r mod q, use the circle chart β=rp/q+Le v and put u=n/(qL), A=(L−1)/L. At time n+jq the signed error is Le(u+j/L−v). For any accepted run, successive principal errors differ by exactly +e because they are in the same interval of length <1/4. The endpoints give (L−1)e<h(n+(L−1)q)≤K/(n+(L−1)q) for any fixed uniform tail bound K. In particular u and v are uniformly bounded. This justifies a unique small chart at rp/q; as p,q are coprime and Le=o(1/q), different charts are disjoint. A finite prefix of possible starts has no effect on the limits. The last index tends to infinity uniformly even for bounded n.

In the increasing sign, first positivity gives v<u and last acceptance implies (u+A)(u+A−v)<k+o(1). These two conditions with a fixed positive margin are sufficient for all starts with u bounded away from zero: the function t(t−v) increases on t≥u≥max(0,v), and n h(n)→τ uniformly on this part of the tail. Thus the limiting joint region is
```
u≥0,     u+1−k/(u+1)<v<u.
```
Boundary sets are immaterial. Its projection onto v has endpoints 1−k and k−1 for k>1, since 1+u−k/(1+u) increases and allowable u range from 0 to k−1. The allowed u's in each residue have lattice spacing 1/L, with an origin shift at most 1/L. Every compact subinterval of the projected interior is realized uniformly in all q residue charts for large q: choose an interior u on a small neighborhood of each phase, then use the grid and a finite subcover. The endpoints bound all charts from above. Multiplying by qLe gives the measure claim. For the multiplicity count each u contributes a v interval of length tending to (k/(1+u)−1)_+. The upper endpoint test alone bounds it uniformly by the same formula with k+o(1) and A in place of 1; the lower bound can first drop u<η, then let η↓0. Summing by residue as a Riemann sum and multiplying by q L²e→a² gives
```
∫_0^(k−1) [k/(1+u)−1] du = k log k−k+1      (k>1).
```
More locally, at fixed interior v, M_q(rp/q+Le v)/L converges uniformly in r to ((v+√(v²+4k))/2−1−max(0,v))_+. The integrated formula therefore measures something the offset projection cannot recover.

## Two signs, one offset

For the decreasing sign use the **same** physical chart β=rp/q+Le v; now the signed error is Le(v−u−j/L). Its endpoint requires v>u+A≥A. All successful decreasing-sign starts also have bounded u and v: the first accepted error exceeds (L−1)e, so n(L−1)e≤K, and a middle comparison bounds v once u is bounded. Thus a joint offset cannot switch between charts. The previous increasing bound yields v≤k−1+o(1); the joint support is empty eventually for k<2, and its rescaled width is at most (k−2)_++o(1).

For every compact interval inside 1<v<k−1 choose a decreasing-sign start in q≤n<2q for each residue. Then u→0 uniformly, v>u+A, and all products t(v−t) at t=u+j/L are at most v+o(1)<k. Those launches work simultaneously with the increasing-sign launches guaranteed above. The entire interval is attained asymptotically. A decreasing start must have u<v−A, while an increasing start must have u>v, so the two sets of progression indices are disjoint even at finite q in this chart. Interchanging signs treats primitive approximants from the other side. The [projective affine gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8730d2425be368faf35b967ac98a540f7005bddf/sources/project03-affine-tangent-marks-projective-palette.md) is a different slice: for β=Rα+S with rational R,S, surviving charts require Rp+Sq∈Z and then v=R/(qL)→0. Thus fixed affine marks cannot see the two-sign band, even when they pass the increasing-sign gate.

## Three archive mechanisms

* [Apollonian-style residue controls](https://github.com/eliottcassidy2000/math/blob/b8835b2c61c7abe72df8f286bdd5b48c7ef6bc78/05-knowledge/results/chanpak_waves_20261113/scripts/wave23_prereg.md): matching the local grid address is a control, not a witness. Both signs must be tested in the very same phase v; separate marginal measures cannot recover their overlap.
* [Polygonal Pascal and hexagonal clocks](https://github.com/eliottcassidy2000/math/blob/b8835b2c61c7abe72df8f286bdd5b48c7ef6bc78/05-knowledge/results/polygonal_pascal_hexagon_clocks_20261205/README.md): projections along different axes keep different information. Projecting the launch region to v counts offsets; integrating its u-fibers counts actual starts.
* [Dehn/scissors side channels](https://github.com/eliottcassidy2000/math/blob/b8835b2c61c7abe72df8f286bdd5b48c7ef6bc78/07-reflections/dehn-scissors-side-channel-addendum-s637.md): equality of a scalar does not transfer the marked geometry. Here the extra mark is the start residue plus normalized start height; it detects sign separation even on a common offset.

A finite numerical check for τ=1 and L=512, on the phase mesh 1/8192, using u on the spacing-1/L grid and h(n)=1/n, gives rescaled increasing support and integrated launch profile approximately (6.00464, 2.55380) at a=1/2, (1.55811, 0.24733) at a=3/4, and (0,0) at a=1.05. The analytic constants, not the sampled mesh, prove the limits.
