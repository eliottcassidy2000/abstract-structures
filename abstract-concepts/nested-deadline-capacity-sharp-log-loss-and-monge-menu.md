# Nested deadline capacity: sharp log-scale loss and a faster exact menu

This extends the [nested deadline capacity formula](https://github.com/eliottcassidy2000/math/blob/f48106ec5861f9bed4f9d021f913ac087872061c/research/gilbreath-deadline-channel-exact-capacity-and-jacobi-spectrum.md) and the [sparse-menu result](https://github.com/eliottcassidy2000/math/blob/e73337bf26ef264e99e4cd217b6c895ae9abd841/research/gilbreath-deadline-capacity-sparse-menu.md). The capacity here is the optimal information over priors on the retained deadlines, conditional on a common nested suffix law. There is no assertion about actual prime gaps.

## A single edge depends only on its log length

Take an edge [a,b] with 0<a<b. Set d=log(b/a), z=d/2, and write f(q)=q log q. Substitution in the secant weight gives

```text
w(a,b) = (b−a) exp(−(f(b)−f(a))/(b−a))
       = φ(d) = 2 sinh(z) exp(−z coth(z)).
```

The first edge [0,b] contributes exactly one regardless of b. On a positive edge, Jensen's inequality shows that arbitrary subdivision is bounded above by the integral of exp(−f'(q)), namely d/e. Refining to mesh zero attains that supremum. Hence the **exact worst logarithmic loss for one edge** is

```text
G(d) = log((d/e)/φ(d))
     = log(z/sinh(z)) + z coth(z) − 1.
```

Writing this as a function of z, its derivative is 1/z−z/sinh²(z), which is nonnegative. It is at most z/3: the power series of (1−z²/3)sinh²(z) has coefficient 1 at z², zero at z⁴ and negative coefficients thereafter. In detail, the z^(2n) coefficient for n≥2 has the sign of 1−(2n)(2n−1)/12. Thus (1−z²/3)sinh²(z)≤z², giving the derivative bound directly. Integrating from zero proves

```text
0 ≤ G(d) ≤ d²/24,          G(d)=d²/24+O(d⁴) as d→0.
```

The last expansion follows by dividing the first three nonzero terms of sinh(z) and cosh(z). The factor 1/24 is sharp in the one-edge bound. For the menu, replace every merged edge's fine total by at most exp(G(d)) times its coarse weight. Unchanged edges have factor one. In particular the bin construction from the sparse-menu result loses at most **δ²/24** nats, improving δ²/8. The exact per-edge factors also give a weighted certificate for nonuniform bin widths. The quadratic coefficient is asymptotically sharp as a uniform worst-case bound over unrestricted log span: repeat many δ-edges, finely subdivide each, and let the common first summand of one become negligible. This does not assert that every particular binning rule attains the bound.

## Optimal finite menus and the role of geometric spacing

The edge weight φ(d) is increasing and strictly concave on positive d. For z=d/2, the logarithmic derivative with respect to z is z/sinh²(z). The sign of the second derivative of φ is the sign of

```text
g(z) = z²+sinh²(z)−2 z sinh(z) cosh(z).
```

Here g(0)=0 and g'(z)=−4z sinh²(z)<0. For k≥2 and k at most the number of available masses, an optimal k-deadline menu uses both extreme masses (moving an endpoint outward strictly increases an edge). With the full continuous interval available and L=log(q_max/q_min)>0, strict concavity gives the unique optimal *mass positions*: equally spaced on log scale. The exact capacity at k deadlines is

```text
C_k = log(1 + (k−1)φ(L/(k−1))).
```

The continuum capacity loss at fixed L as k→∞ is

```text
C_infty−C_k = L³/[24(e+L)(k−1)²] + O_L((k−1)^−4).
```

So the order of the square-root dependence on tolerance cannot be improved in general, even before one restricts which masses are available. For a finite menu one must still optimize over the actual positions.

For that finite optimization put x_i=log(q_i). Whenever i<j<b<c, concavity implies
`φ(x_b−x_i)+φ(x_c−x_j) ≥ φ(x_c−x_i)+φ(x_b−x_j)`.
This follows by comparing increments of the same length x_j−x_i, at the smaller versus larger base. Adding the preceding DP row to each predecessor does not affect the inequality. It implies the smallest maximizing predecessor index is nondecreasing in the endpoint index: crossing optimal predecessors could be exchanged, and a tie must retain the smaller predecessor. The same exchange holds when only increasing pairs are allowed; both crossed pairs remain legal in the contradiction. Compute each row by finding the midpoint endpoint's best predecessor and recursing with the left and right predecessor ranges restricted by that index. At each recursion depth the candidate ranges have only shared endpoints, so the computation is **O(km log m)** real arithmetic/comparisons rather than O(km²). The first edge is set separately to one. This is an operation count, not a claim of exact floating-point comparisons.

## Three archive transfers

- [March staircase source–sink bookkeeping](https://github.com/eliottcassidy2000/math/blob/83ad66be0d84e132a8e54696b25556fa5bc820a5/05-knowledge/results/staircase_source_sink_s164.out): retain the orientation and boundary terms before compressing triangular coordinates. Here the increasing-index triangle is essential for the no-crossing DP argument; swapping endpoints is not a harmless relabeling.
- [June Beatty–Pell address and carry](https://github.com/eliottcassidy2000/math/blob/57d1d8e6b6ef1501bc5a09d23d9e41095c846e8a/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md): the right coordinate can be below the visible token. Here the mass index is not the natural spacing; its logarithm is. The continuous geometric menu is a benchmark, and the finite ordered masses still need the exact selection step.
- [October source-conductor multiplicities](https://github.com/eliottcassidy2000/math/blob/e34b69dcad1eff43cfef2a809e06a4c4bda84a21/05-knowledge/results/source_conductor_collision_multiplicity_20261020/ACTUAL_SOURCE_CONDUCTOR_AND_COLLISION_MULTIPLICITY.md): support alone loses sharp quantitative information. Here counting how many deadlines were omitted loses the capacity estimate; the actual log lengths give the sharp local penalty.

Next transfer obligation: estimate genuine prime-induced deadline masses, or establish a suitable comparison with the synthetic nested law. The sharper deterministic compression does neither by itself.
