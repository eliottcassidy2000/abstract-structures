# Exact large-displacement transfer inside a recurrent cap-nine component

The [one-prime switching law](https://github.com/eliottcassidy2000/abstract-structures/blob/a4c58ec7d37cb02fe5b2f3e2908acf7dace7ff0c/abstract-concepts/gilbreath-cap-nine-depth-three-one-prime-component-switching-law.md) gives the leading coefficient. There is also an exact transfer rule for the long unconstrained segments between marked crossings.

Fix either endpoints u,v in the same recurrent component of the 105-wheel. In the lifted half-coordinate, let the segment advance by exactly D with the prescribed residue D≡v−u mod 105 (using the terminal site coordinate of each state). Write L_uv(D) for the maximum appended cells. Then for each such pair, for all sufficiently large D in that residue class,
```
L_uv(D+105) = L_uv(D)+18.
```
This is an exact eventually affine transfer, not merely an O(1) estimate. The window with a sieve prime has other constraints at the crossing segments; the formula here is for the unconstrained interior of one component.

## Cycle-deficit argument

Put weight 18d−105 on each arc of displacement d. The total over a path of n cells and displacement D is 18D−105n. By the [directed circuit census](https://github.com/eliottcassidy2000/abstract-structures/blob/7602c427c56f4afe96ebf058cbfef4ea6c4eda3c/abstract-concepts/gilbreath-cap-nine-wheel-span-to-cell-density.md), all simple circuits have nonnegative weight. All zero-weight simple circuits are 105:18, and at least one occurs in each component.

* A shortest-weight path of prescribed displacement has weight bounded below by the minimum over simple endpoint paths: remove simple cycles and each removal weakly decreases weight.
* Its weight is bounded above independently of large D: use fixed connectors from u to a zero circuit, then to v, and fill the rest with displacement-105 zero-weight laps. The fixed connectors have the required residue.
* If a long path with these bounds visited no zero-circuit vertex, all of its removed simple cycles would have positive integer weights. Each would cost at least 1, so their number is bounded, as is their length individually because the component is finite. The simple remainder is bounded too. This contradicts large D.

Thus every optimum at sufficiently large D visits a vertex where it can insert a 105:18 circuit, and the optimum weight for D+105 is no greater. This bounded integer sequence eventually stabilizes, proving the exact recurrence. No primeness, sieved-site occupancy, or probabilistic model enters the transfer argument.

The next exact problem is to glue these affine transfers across the finite set of crossing types and the one-way component bridges. For a fixed prime residue class modulo 105, the long pieces have lengths affine in the prime, so this is a way to attack the bounded error in the switching law rather than only its leading coefficient.
