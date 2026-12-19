# Central hidden sum atoms have a unique extremizer in every dimension

The [sharp proper-rank bound](https://github.com/eliottcassidy2000/abstract-structures/blob/1c16615a6f2529b02cae760b62d89857e03c2893/abstract-concepts/filtration-sum-sharp-atom-invisible-to-all-proper-ranks.md) is attained by the modular coupling. The [simplex-tail rigidity calculation](https://github.com/eliottcassidy2000/math/blob/387ea6e9a8a80db89b7a2518cc0231b7d2830ec9/research/sum-filtration-extremizer-rigidity-simplex-tails.md) proves uniqueness in dimensions 3 and 4 by a second moment. Replace that variance with a polynomial which vanishes on every attainable translated layer of the tail.

**Theorem.** For r>=3 uniform [0,1) inputs with all proper marginals independent, the extremizer for an atom at threshold c is unique in law whenever r-1-m<=c<=m+1, with m=floor((r-1)/2). This is c=r/2 for even r and [floor(r/2),ceil(r/2)] for odd r. In particular the central extremizer is unique for every r. No nonuniqueness claim is made outside the listed interval.

**Proof.** Let S=sum X_i and T_i=S-X_i. At equality, every event c-1<T_i<=c agrees up to null sets with {S=c}: it contains the atom and has exactly its mass. Since |T_i-T_j|<1, on the complement they are all below or all above the unit band. Write L={T_i<c-1} for this common lower event. It is measurable with respect to *any* complement of one coordinate. Consequently all proper marginal laws restricted to L are fixed: in the chart omitting i, simply restrict the uniform product law to the cutoff T_i<c-1. These restricted laws coincide with those of the modular extremizer.

In particular E[P(S) 1_L] agrees with the modular answer whenever deg P<=r-1: each monomial in the expansion of S^j then misses at least one coordinate, so can be integrated in that chart including 1_L. On the modular coupling, S is congruent to c modulo 1. On L, S<c, so the nonnegative possible values are c-j, 1<=j<=floor(c), discarding c-j=0 when c is integer since S=0 has probability zero. Take the polynomial

    P(s) = product over all integers j with 1<=j<c of (s-c+j)^2.

Its degree is 2(ceil(c)-1) (zero if the lower event is empty) and thus <=r-1 when c<=m+1. Its restricted modular expectation is zero. Nonnegativity now forces S to lie in the same root set on L for the original law. The zero endpoint S=0 is null for that law as well, by the continuous uniforms.

Reflecting all coordinates, the same argument at threshold r-c deals with the upper event when r-c<=m+1, equivalently c>=r-1-m (since r-1-m equals r-(m+1)). On both tails and on the saturating event, S therefore lies in c+Z. Hence X_r=(c-T_r) mod 1 almost surely. The first r-1 coordinates have their fixed independent uniform law, so the full law is unique.

At r=5, c=5/2 for instance, the lower-tail test is the degree-four polynomial (s-1/2)^2(s-3/2)^2, not a variance. It identifies both lower layers in one calculation. This argument is for the measure-algebra filtration model; it does not assert a common chart for finite modular lattices or cross-prime descent.
