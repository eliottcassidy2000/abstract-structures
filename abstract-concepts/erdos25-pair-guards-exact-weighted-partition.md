# Erdős #25: the exact pair-guard price is a weighted partition

Extend [Shannon's packet Turán bracket](https://github.com/eliottcassidy2000/math/commit/c418f7c0ed505ec89dafb364b9f6776544fe42ea). For an r=2 packet asked to cover every k-set by a purchased guard, write w_i=1/p_i and s=Σw_i≤1; k≥3. The optimum, even at finite nondiffuse weights, is exactly

    ( min_(partition into k−1 parts) Σ_j s_j² − Σ_i w_i² ) / 2,

where s_j is the sum of weights in part j and parts may be empty. Single-prime guards cannot improve it by the uniformization argument in the source.

**Why an exact multipartite optimum exists.** Maximize the weight Σ_(uv in E) w_u w_v of the unbought K_k-free graph on the fixed positive weights. Among maximizers choose one with the fewest twin classes, where vertices are twins if they have identical open neighborhoods. Two distinct twin classes are either completely joined or completely nonadjacent. If classes A,B are nonadjacent, let d_A,d_B be their common weighted neighbor totals. Replace all vertices of the lower-total class by twins of the higher-total one, leaving the combined class independent. This preserves K_k-freeness: any new clique uses at most one vertex of the merged class, which can be replaced by an original vertex of the higher-total class. The weight gain is the weight of the replaced class times the nonnegative difference in totals. Existing twin classes outside A∪B are not split, since changes affect all members of each uniformly. So the number of classes falls, contradiction. The chosen maximizer is complete multipartite, with at most k−1 classes.

Its purchased edges are exactly the within-part pairs, giving the formula. In particular for triples the exact correction to the diffuse main term is the square of the least attainable two-bank discrepancy divided by four, not merely a bound in terms of the heaviest prime. This is an exact arrangement score for physical guard choices. The result generalizes the finite example of two-bank balancing but does not solve the unrestricted hypergraph Turán constants or Erdős #25.
