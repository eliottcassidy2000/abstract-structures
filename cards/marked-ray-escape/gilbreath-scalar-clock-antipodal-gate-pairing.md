# Pair gate increments by sign class to enlarge the scalar wall clock

The [one-layer prime-source theorem](https://github.com/eliottcassidy2000/math/blob/1ba28ba43ce11056cf96f6d62bab5b40a98a0f26/research/gilbreath_single_comparison_layer_actual_prime_sources_full_scalar_mod_p_20261214.md) uses p−1 independent nonzero flips at an odd prime clock. The exact same frozen-board model has a stronger computable certificate when increments are not all repeated. Keep their **unordered antipodal classes** {c,−c} in F_p; let m be the number of nonzero gates and M the largest class multiplicity. Then the attainable scalar set has size at least
```
                  min(p, m+1+min(floor(m/2),m−M)).
```
In particular m+1+min(floor(m/2),m−M)≥p suffices. For a balanced bank it only needs m≥ceil(2(p−1)/3), saving a third of the previous support requirement.

Proof: pair as many gates from distinct antipodal classes as possible. The maximum number of disjoint pairs is min(floor(m/2),m−M), by the complete multipartite matching rule (pair two currently largest nonempty classes; or saturate all outside the largest class when it dominates). Two such gates a,b have four distinct subset sums 0,a,b,a+b, since a≠±b. A singleton has two. Add the local subset-sum sets for these disjoint groups and use the prime-field sumset inequality |A+B|≥min(p,|A|+|B|−1). Every resulting scalar comes from a single frozen board, since the groups are physically disjoint. No lattice combinations enter. This is the same two-duad XOR split as the four-vertex chart, with precisely the case a=±b excluded when counting all four outcomes.

For Lucas-supported sites in the first range p>N/2, m=2(N−p)−o(N). If an additional nonconcentration estimate gave M≤m/2, the scalar coverage window would extend up to every compact interval below p/N=3/4 (rather than 2/3). This is a *conditional improvement of that window*, not an assertion that actual prime-gap increments have the necessary spread. The criterion itself is unconditional and can be checked from one marked prime panel. It does not tell which sign subset is physically selected by the actual inequalities.
