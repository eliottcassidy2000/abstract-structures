# Marked Tate depth versus counted Tate ramification

The [adaptive counting lower bound](https://github.com/eliottcassidy2000/math/commit/d1ea2c9320675b4a779d45398998009ac781a1d3) uses a pair that stays indistinguishable over all fields whose ramification index misses p^k. Here is the exact alternative if one is allowed one finite **Galois module over the base**, not its fixed-point counts. Fix odd p, k≥1 and N=p^k. Write q=p^m ζ(1+p)^b as in [the Kummer slope card](https://github.com/eliottcassidy2000/math/commit/a7baaa89bf4a66051553a279a289ac733bcd223d).

## The marked object and its intrinsic normal form

The abstract G_Qp-module E_q[N] recovers the orbit of the vector (m,b) modulo N under multiplication by a unit of Z/N. In particular it recovers both min(k,v_p(m)) and min(k,v_p(b)), with no extension of the input field. It determines the full isomorphism type: two such modules are isomorphic exactly when these two-coordinate vectors are in the same unit orbit.

By Tate uniformization the module is an extension of the trivial rank-one module by μ_N. Choose g in G_Qp with χ_p(g)−1 a unit. The cyclotomic submodule is intrinsically the image of g−1, since the quotient is trivial and g−1 is invertible on μ_N. Thus every module isomorphism preserves both graded constituents. Having chosen generators, the extension classes live in H¹(G_Qp,μ_N)=Q_p^×/(Q_p^×)^N. Changing generators scales the class by a unit; conversely a unit relation gives an isomorphism of the unframed modules by the extension classification. The Teichmüller part is an Nth power, and p,1+p give the two Kummer coordinates over odd p. For comparison of these modules no independent choice of the two coordinates' scale is allowed.

An explicit orbit label is the content c=min(k,v_p(m),v_p(b)); for c<k, divide the vector by p^c and keep its projective point over Z/p^(k−c), i.e. its primitive-vector class up to units. For c=k there is just the zero orbit. This is the finite version of retaining both thickness and slope, including when the valuation coordinate is not a permissible denominator.

## Sharp interchange of two costs

Depth k is necessary on this side too: the same two parameters p^(p^(k−1))(1+p), p^(p^k)(1+p) have the same level-j modules for every j<k *over the base*. Consequently restrictions to any chosen extension, arbitrary ramification included, agree for those modules. At level k their vectors have the same unit coordinate 1 and unequal valuation coordinates, and so the full G_Qp-modules differ.

More generally a hybrid interrogation using full modules at all levels below k, with arbitrary restrictions, and cardinalities at all levels over fields of ramification index not divisible by p^k, is blind to this pair. The second half is exactly the cited adaptive count theorem; the two equalities use the same pair, so the hybrid cannot gain by alternating the techniques.

Thus the two sufficient solutions are one totally ramified degree-p^k field (a scalar count, previous card) or a base-field level-p^k extension class (a richer relational read). The identical-witness argument proves a lower bound for their joint restricted model. Neither is an oracle available from the ordinary Euler factor; neither yields a global height estimate.
