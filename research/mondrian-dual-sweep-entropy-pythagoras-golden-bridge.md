# Mondrian dual realization and an exact entropy Pythagorean law

For a fixed plane bipolar contact diagram, the one-axis weighted log barrier suffices to produce a genuine rectangular tiling, not just positive side lengths. This is an electrical proof of the classical *order* version of area realizability (see [Eppstein–Mumford–Speckmann–Verbeek, Lemmas 3–4](https://pure.tue.nl/ws/portalfiles/portal/3390742/1474534208601.pdf#page=8)). The new crosswalk here is an exact finite entropy splitting and a five-edge golden obstruction to rational realization. Strong tile adjacencies and integrality are additional tests.

## 1. Construction: sweep the cuts

Let G be a connected plane st multigraph with s,t on its exterior, all edges on directed s–t paths. Every edge e is one tile of prescribed positive area A_e. Pin x_s=0,x_t=W>0 and set w_e=x_v−x_u for e:u→v. Maximize
```
Σ_e A_e log w_e
```
on w_e>0. A topological order makes this feasible. Vertices lie in [0,W], any boundary degeneracy sends the objective to −∞, and the Hessian is negative definite on zero-boundary potentials. Thus the unique maximizer is interior. The stationarity equations say h_e=A_e/w_e is conserved at every interior vertex. This is the weighted version of [Euler’s positive log barrier](https://github.com/eliottcassidy2000/abstract-structures/blob/08dc1a6b374aa87206ea9f9a083a55011923c55a/research/mondrian-positive-contact-diagram-log-barrier-and-stability.md).

Insert a return edge t→s along the outer face, carrying flux H. The augmented flow is a circulation; in the plane its values are exact differences of face potentials y, with the two sides of the return edge at 0 and H. This follows by integrating along dual paths: the signed sum around every dual face is the divergence at the corresponding primal vertex and vanishes. Orient ordinary dual edges from the lower face to the higher face.

For any vertical line at x not equal to a vertex coordinate, take S={v:x_v<x}. Both S and its complement are connected because the appropriate s–v or v–t paths are monotone. The cut including the return edge is a bond, so its dual is a simple cycle in the plane dual (parallel-edge cases are allowed). Delete the dual return edge. All remaining crossings point the same way by the orientation of the cut, forming a dual path from y=0 to y=H. Consequently the vertical intervals of all tiles crossing this line partition [0,H] in path order. Hence the closed tile rectangles cover the whole box without interior overlap. Coincident marked levels are allowed; the order of unrelated endpoints along a segment is not guaranteed. The construction is a weighted version of the [plane-st dual/visibility mechanism](https://workshop.tcs.uj.edu.pl/mszana2015/gutkraw/unified.pdf#page=8). Conservation also gives WH=Σ_e A_e.

Example of stronger contact failure: split into two columns, each with two stacked tiles. If the bottom-to-total area fractions are a/(a+b) and c/(c+d), their two horizontal endpoints lie in that order. The crossing contact changes across ad=bc; at equality the seam endpoints align. The embedded one-axis graph remains the same throughout.

## 2. Exact entropy split

Let (w,h) and (w′,h′) be two realizations on the same marked plane graph, pinning the same outside width. (If necessary, rescale one horizontally and inversely vertically, preserving all its areas.) Set A_e=w_e h_e and A′_e=w′_e h′_e. The width difference is a zero-boundary gradient; the height difference is conserved at interior vertices. Therefore
```
Σ_e (w′_e−w_e)(h′_e−h_e) = 0.
```
This same pairing underlies [the square-root area-defect identity](https://github.com/eliottcassidy2000/math/blob/43ebc28c968331cbd4e843b322c5d3a111e504f6/research/mondrian-24-positive-rival-eleven-percent-area-defect.md). A different, exact nonlinear identity follows by expanding D(b||a)=b log(b/a)−b+a:
```
Σ_e D(A′_e||A_e)
  = Σ_e h′_e D(w′_e||w_e) + Σ_e w′_e D(h′_e||h_e).
```
The logarithmic terms agree tile by tile from A′/A=(w′/w)(h′/h). The remaining terms agree after summation by the cut–flow pairing. In particular each width or height discrepancy has a nonnegative contribution, so no other tile can conceal it in the total area divergence. This holds for finite changes, not just perturbatively close layouts. For a single tile and φ(r)=r−1−log r, the bound is
```
φ(w_e/w′_e)+φ(h_e/h′_e) ≤ Σ_i D(A′_i||A_i) / A′_e.
```
Infinitesimally, with log variations α=δlog A, u=δlog w and v=δlog h, the area-weighted inner product gives u⊥v and α=u+v. Indeed Σ A_e u_e v_e=Σ δw_e δh_e=0. The two spaces are complementary: scaled zero-boundary gradients and scaled flows conserved at the interior vertices. Thus log-width and log-height sensitivities are complementary **orthogonal projections** in the metric with weights A. It is a literal Pythagorean pair, `||α||²_A=||u||²_A+||v||²_A`, with the displayed entropy formula as its finite counterpart. No shtuka realization follows from this entropy calculation.

## 3. Five rational areas that force irrational shape

Take the Wheatstone st graph with edges s→x, x→t, s→y, y→t, x→y in its plane bipolar embedding. Set W=1, put area a on the first four edges and c>0 on x→y. Reflection plus uniqueness gives y=1−x. Stationarity at x is
```
a/x − a/(1−x) − c/(1−2x) = 0,
(1−2x)² = c/(4a+c).
```
The second equation fixes the positive bridge width 1−2x. For equal areas c=a, it is 1/√5 and x=(5−√5)/10. So five rational areas admit this real contact layout, but not even a horizontal/vertical rescaling with rational side lengths: the bridge width divided by the outside width is invariant and irrational. For a,c rational, the rational locus is exactly c/a=4r²/(1−r²) for rational 0<r<1; necessity is the displayed equation, and sufficiency follows because all widths are rational and all heights are a rational area divided by a rational width. In particular any positive integer c/a gives irrational shape: c/a=k implies k(k+4) falls strictly between (k+1)² and (k+2)². Equal-area tiles here repeat shapes. This is not a perfect Mondrian with fewer tiles.

## Three archive transfers

- [Cross-dimensional shear and path-independent flows](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md#cross-dimensional-shear-and-path-independent-flows): plane cut integration is a literal path-independence test, not a visual analogy.
- [Golden relay factorization](https://github.com/eliottcassidy2000/math/blob/87e3edf11a4ab9694c55c163254a020cf5686969/05-knowledge/results/pollock_additive_cyclotomic_golden_relays_20261205/README.md): keep the square condition after solving the real equation. The new bridge produces √5, not an implication for the old additive-Pollock question.
- [Pathwise logarithmic capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md#pathwise-coin-extraction-and-logarithmic-capacity): keep the actual potential and its constraints. Here the logarithm yields a finite exact divergence identity; it does not solve the archived extraction problem.
