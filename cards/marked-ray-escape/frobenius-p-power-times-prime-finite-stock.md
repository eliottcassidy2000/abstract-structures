# Two subfield stocks give exact marked Frobenius support at degree p^a times a larger prime

The [large-base reflected semigroup rule](https://github.com/eliottcassidy2000/math/blob/a908a4162ca9cf5abd678e72a126de6f13ebf56a/research/projective_frobenius_near_saturation_exact_semigroup_support_20261214.md) can fail over small prime fields: the small cycle length can actually run out. The [semiprime calculation](https://github.com/eliottcassidy2000/math/blob/3d73de73f2f3e2f992ca98e777c0af9049e0b39e/research/projective_frobenius_exact_semiprime_size_holes_at_mark_saturation_20261214.md) resolves degree pℓ. A two-stock formula gives the exact support at degree D=p^aℓ with prime p<ℓ, a≥1, for **every** base prime power q. This is the support for an invariant normalized chart with at least three ordered rational marks; it is not a statement about two-mark descent.

Let h rational sites remain unmarked, with 0≤h≤q−2. Put

    A=(q^(p^a)−q)/p,      B=(q^(p^aℓ)−q^(p^a))/ℓ.

The allowed unmarked sizes are exactly

    [0,h] + p[0,A] + ℓ[0,B],

where intervals denote integer intervals. Thus with no free rational sites, for a given residue r mod ℓ let i_r∈[0,ℓ−1] satisfy p i_r≡r. If i_r>A the whole residue class is absent. Otherwise that residue's sizes are exactly p i_r+ℓ j for

    0≤j≤B+p floor((A−i_r)/ℓ).

With h free sites, take the indicated union of shifts by 0,…,h.

## Why both bounded stocks are full intervals

The nonrational points in the subfield of degree p^a have cycle lengths p,p²,…,p^a. Scale by p. After adding through length p^j the scaled total is (q^(p^j)−q)/p, which is at least p^j−1 for j≥1: setting x=p^j≥p gives q^x−q≥2^x−2≥x(x−1)≥p(x−1). An interval containing zero and that total joins its shift by each next scaled coin p^j. This gives [0,A] by induction, and also proves the prime-power degree rule without any field-size restriction.

Outside that subfield, every length is ℓ p^j. Scale by ℓ. After adding through ℓ p^j the total is (q^(ℓ p^j)−q^(p^j))/ℓ, because the added points are exactly those in the degree-ℓ p^j subfield outside its degree-p^j subfield. For j=0 this is at least ℓ−1≥p−1, by 2^ℓ−2≥ℓ(ℓ−1). For j≥1, set x=p^j and use (q^ℓ)^x−q^x≥x q^(x−1)(q^ℓ−q). Since q≥2 and x≥2, the scaled total is at least 2x(p−1)≥p x, sufficient for the next coin. This gives [0,B]. The stocks come from disjoint cycles, so their sizes add. Also B≥p−1, so consecutive choices i=i_r+ℓ t give overlapping or consecutive j-intervals, proving the residue-window assertion.

## Exact free-site requirement

The least h that eliminates all possible holes, if that many rational sites may be freed, is

    max(p−1, ℓ−1−(q^(p^a)−q)).

If h<p−1, size h+1 is missing. If pA+h<ℓ−1, size pA+h+1 is missing because it is below the first positive ℓ-coin. Conversely h≥p−1 fills [0,pA+h] with the p stock and unit sites, and if its length reaches ℓ−1 it joins every shift by ℓ. For q=3, D=22, the formal minimum is four free sites, but three ordered marks permit at most one. With one free site the first missing size is eight. Thus even freeing p−1 sites need not cure saturation over a small field. This is a finite stock obstruction, not a gcd obstruction.

A separate bounded subset-sum replay checked these exact support windows for (q,D)=(2,6),(2,10),(2,12),(2,15),(2,20),(3,12), including all permitted h. The marked chart scope is essential.