# Transitive-subtournament homology for every odd carousel inflation

Write C_(2m+1) for the tournament in which site i beats the next m sites in the cyclic order. Let B_i(t) be the reduced Betti polynomial of the transitive-subtournament complex of the nonempty tournament substituted at site i. Over any field the polynomial of the inflation is

    t + Σ_(cyclic runs I of length m) ∏_(i in I) (t B_i)
      + t^(-1) Σ_(cyclic runs I of length m+1) ∏_(i in I) (t B_i).

In particular identical child polynomials B give t+(2m+1)t^m(B^m+B^(m+1)). The triangular and pentagonal formulas are the first two cases. The heptagonal step removes both the single-child and two-child channels: the first new homology must involve three *consecutive* children. Thus the number of consecutive children needed for the first new channel recovers the size of the outer odd carousel, not merely the first two cases.

## Proof

A nonempty transitive set has a source, so it lies in a cyclic interval of m+1 vertices. Conversely such an interval is transitive. The facets of the outer complex K are exactly those intervals. Regard them also as closed arcs of length m on the real circle of circumference 2m+1. Each arc is shorter than a semicircle, so any nonempty intersection is geodesically convex, hence contractible. Integral endpoints ensure a nonempty intersection contains a vertex. The two covers (facets of K and arcs on the circle) therefore have the same nerve. The simplicial nerve lemma gives K homotopy equivalent to a circle.

For a nonempty transitive S, write [a,a+s] for the unique smallest short cyclic interval containing S: the complementary gap between its extremes is longer than half the circumference (singleton convention s=0). The facets containing S start at a−j for 0≤j≤r=m−s. If S skips any point in [a,a+s], that point is in every link facet, so the link is a cone. Otherwise S is a consecutive run. Then its link facets have j nearest points on the left and r−j nearest on the right. For r=0 the link is {empty face}, with reduced polynomial t^(-1); for r=1 it is two isolated vertices, with polynomial 1. For r≥2 the intersection of link facets with minimum and maximum j values j_min and j_max has size r−(j_max−j_min). Thus their nerve consists of two simplices glued along their shared simplex on the r−1 interior indices, and is contractible.

Finally augment the simplicial chain complex of each child and split off the contractible two-term complex pairing a chosen vertex to the empty face. In the remainder only reduced chains on nonempty faces occur. In the inflated chain complex fix the set S of sites where a remainder was chosen. The other factors are the chosen-vertex copies, with allowable supports forming link_K(S). In shifted grading degree equals face cardinality, so Künneth gives contribution B_link_K(S)(t)∏_(i in S)(tB_i). The circle and the only two nontrivial link types give the displayed formula.

Example: C7[C3] has B=t+7t^6+7t^7, and C3[C7] has B=t+3t²+3t³, on the same 21 sites. More generally reversing any two different odd carousel rungs changes the least degree above 1 from twice the outer parameter to twice the inner parameter, even though top degree is unchanged. Exact binary simplicial-boundary replay checked every named link at orders 3,5,7,9,11,13 (1,416 faces, including six empty faces). No implication for degree-57 Moore existence.
