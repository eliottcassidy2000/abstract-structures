# Two shore charts can differ at exactly one dyadic precision

Extend [Shannon's weighted quota flag](https://github.com/eliottcassidy2000/math/commit/88c14d97c3f1e74d23014e5f3b62d68b2b3caff9). For every e>=1 there are two simple contact charts with just two subset quotas (vertex quota weights in {0,1}) whose quotient state counts modulo 2^j agree at every j>=1 except j=e+1. At that one precision they differ by a factor of two. At every odd modulus the state counts and groups agree.

Use a base quota group H=C_(2^(e+1)) × C_(2^e) and one odd chord. In the first chart the odd-chord quota column is (1,0) and in the second it is (0,1). The Smith presentation then gives groups

    G_long  = C_(2^(e+2)) × C_(2^e),
    G_short = C_(2^(e+1)) × C_(2^(e+1)).

The log base two state counts mod 2^j are respectively min(e+2,j)+min(e,j) and 2min(e+1,j). They match for j<=e and j>=e+2, and differ by one for j=e+1. A high-precision state *count* cannot recover the missing information. This does not claim the high-precision abstract groups are isomorphic.

To realize the relation columns with subset quotas rather than large numerical weights, use two separate bipartite stars, with 2^(e+1) and 2^e leaves. Give the first star's leaves quota weight (1,0) and the second's (0,1), with both center weights zero. Their signed shore vectors have the desired magnitudes, and signs do not affect the relation lattice. Add one triangle, weighting just its root by (1,0) or (0,1) and leaving its other weights zero. The stars and triangle are simple, the free cycle contribution β−o vanishes, and the graph itself is the same for both quota markings.

Disjoint copies with separate pairs of quota coordinates let one prescribe any finite set of differing dyadic precisions, with independent integer multiplicities in the difference of log state counts. Orient each copy's choice of long versus short to choose the sign. Counts at every unlisted precision agree exactly. These examples are physical simple charts for the algebraic quota map; the even clock is still an extension of the original odd Catalan model, not an unrestricted #600 assertion.
