# Integer rounding after the mover Schur complement excludes orders 776 and 777

Combine the [two-set spectral bound](https://github.com/eliottcassidy2000/abstract-structures/blob/9c1dfd564ee17cddeabc2bf5165985a053b11bc0/abstract-concepts/moore-independent-mover-schur-complement.md) with the [integer-variance idea](https://github.com/eliottcassidy2000/math/blob/31bd3385a05057da984b178da1e2d7c545c69ade/research/ramanujan_moore_57_integer_spectrum_observation_bounds.md), but round *after projecting out the movers*, using the named unique-neighbor layer. A hypothetical repair at budget 51 still requires all 51 pins moved. Its remaining order is at most 775 instead of 777. This does not close budget 51.

Let x,y be the indicators of the 51 movers and r survivors and let B=A+8I−J/50. The nonzero eigenvalue of B is 15. Set Q=349, q=8r/Q, a=average surviving degree, and e=a+8−q≥0. The residual z=B(y+(r/Q)x) is orthogonal to Bx, has squared norm 15re, and vanishes on the movers, using that they are independent and have no neighbors among the survivors. On a survivor v it equals deg_R(v)+8−q. At a deleted nonmover incident to j distinct movers it is deg_R(v)−(8−j)r/Q. This last coordinate lies on a shifted integer grid depending on the marked multiplicity j.

For the survivor layer let θ be the fractional part of q. For integer Y and real q, the elementary inequality (Y−floor(q))(Y−floor(q)−1)≥0 expands to (Y−q)²≥θ(1−θ)+(1−2θ)(Y−q). Sum at the survivors with Y=deg_R(v)+8: their contribution is at least r θ(1−θ)+(1−2θ)re. On the deleted nonmover layer there are at least 3491−2r sites with j=1: if n_j counts that layer's multiplicities, then sum j n_j=57·51 and sum (j−1)n_j = r−292, so n_1≥57·51−2(r−292) since j≤2(j−1) for j≥2. Each such site independently contributes at least δ², where δ is the distance of 7r/Q to an integer. These are disjoint layers. Consequently
```
e ≥ [r θ(1−θ)+(3491−2r)δ²]/[r(14+2θ)].
```

Compare the resulting lower bound a=N/D to the elementary necessary hexagon-free condition a[(a−1)²+1]≤r−1, as in the marked two-set note. The following exact integer replay excludes both new orders (it permits pentagons):
```js
for (const r of [776n,777n]) {
  const Q=349n,h=8n*r%Q,j=7n*r%Q,g=j<Q-j?j:Q-j;
  const D=Q*r*(14n*Q+2n*h);
  const N=(8n*r-8n*Q)*r*(14n*Q+2n*h)+r*h*(Q-h)+(3491n-2n*r)*g*g;
  if(N*((N-D)**2n+D*D)<=(r-1n)*D**3n)throw Error("not excluded");
}
```
The integer residues live in different affine grids, so averaging both layers before squaring would lose the correction. This parallels [fold-energy tomography](gilbreath-squared-energy-tomography-without-mean-anchor.md), the distinct physical links in [two-link norm-one voltage](norm-one-two-link-voltage-and-matching-collisions.md), and the [link-tree budget](erdos151-link-tree-twin-budget.md) where exterior contacts are charged on named sites. None of those analogies is needed to infer a property of the original sextic or of the primes.
