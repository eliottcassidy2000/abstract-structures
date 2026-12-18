# A clique shares the cost of certifying a known moving-tail reserve

Start with the [component-minority reserve and short certificates](https://github.com/eliottcassidy2000/abstract-structures/blob/5f79a26e7fb1d6f0bff1e883a93bf8d846df058c/abstract-concepts/gilbreath-tail-reserve-short-xor-certificates.md). In one named residue class of the moving Gilbreath tail, fix a known clean row with exactly k≥1 minority bits. We may query XORs of named pairs in the class. Require that this row always be accepted after at most t wrong and e erased reports, and that every row of minority reserve <k always be rejected under the same faults. The bank may depend on the known row.

Put d=2t+e+1. If d≥k+1 and the majority has at least k(d−k+1) available positions, the exact minimum number of reports is

    k d − binom(k,2).

This is the no-pair-reread optimum. The upper bound uses only distinct reads.

## Cut proof

The fault-ball separation condition is distance at least d to every bad row (if two strings differ at most 2t+e, erase up to e differing positions and split the rest). If a set S of input positions is flipped, the changed pair reports are exactly the edges across its cut in the query multigraph. A single minority flip gives a bad row, so each of the k minority vertices needs degree at least d.

For the multigraph lower bound, write W for total internal edge multiplicity, B for external edge multiplicity incident to minority vertices, and E for all reports. Then E≥kd−W and W≤binom(k,2) because pair reads are distinct. This gives the lower bound. Repeats are a different model, not covered by this lower bound.

Construction: put a clique on the k minority vertices, and give each exactly L=d−k+1 private majority leaves. Other vertices need no queries. Fix a bad row and complement it if necessary, which changes no XORs, so it has fewer than k ones. Suppose a minority positions and z majority positions were flipped. Then a≥1 and z≤a−1. The clique contributes a(k−a) disagreements. The private leaves contribute at least aL−z because each flipped majority position can hide at most one report. The sum is at least a(d−a)+1, which is ≥d since the difference is (a−1)(d−a−1) and a≤k<d. This proves acceptance and rejection with the claimed number of distinct reads. Saving relative to separately fault-protecting k named disagreements is exactly binom(k,2).

Example: with k=3 and (t,e)=(1,1), distance d=4, nine reads suffice and are necessary if no pair is reread. Use triangle edges plus two private leaves on each vertex, saving three reports relative to twelve. The chord square-reader allows copies and has a different optimization. This is a certificate for a fixed known parity reserve, not a blind search, a guarantee that prime rows supply the reserve, or a proof of the unsigned Gilbreath wall.