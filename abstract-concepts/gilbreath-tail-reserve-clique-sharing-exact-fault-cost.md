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

## Allowing physical copies: an exact subsequence

If pair rereads are physically distinct, let W count internal minority reports with multiplicity, B count crossing reports, and Z count majority-majority reports. The singleton lower bound remains E≥kd−W. Flipping all minority vertices shows B≥d. Assume d≥k−1. Choose up to k−1 majority vertices accounting for at least k−1 of the B reports (choose endpoints greedily until reaching the threshold). Flip them together with all minority vertices. The result is bad because it has at most k−1 ones. Its cut has size at most B−(k−1)+Z, so E≥W+d+k−1. Combining,

    E ≥ ceil(((k+1)d+k−1)/2).

This is attained whenever d=kr+1 for an integer r≥1 and there are at least k(r+1) majority vertices. Read each clique edge r times and use r+1 private majority leaves per minority vertex. Distinct physical reports, not named pairs, are the fault sites. For a bad row flipping a minority centres, at most a−1 leaves can hide reports. Its distance is at least ar(k−a)+a(r+1)−(a−1)=ar(k−a+1)+1≥kr+1, since a(k−a+1)−k=(a−1)(k−a). The count is exactly the lower bound. The distinction parallels the [copied prime-modulus chord bank](https://github.com/eliottcassidy2000/math/blob/36799f9dbda41c3d0853af17dcf0f1b0921f931d/research/chord-layer-square-reader-linear-fault-sharp-replication.md), but here replication is optimal on the shared comparisons rather than on every read. For k=3,d=7 the budget drops from 18 distinct reads to 15 when repeated reports are permitted.


For **three** minority sites the repeated optimum is in fact **2d+1 for every d≥3**, given d+2 majority sites. The general lower bound is 2d+1. Give the three clique edges multiplicities as equal as possible, totaling d−1, and attach enough private leaves to make each centre's degree d. There are 3d−2(d−1)=d+2 leaves. For a flipped set of a centres the cut before flipping leaves is ad minus twice the total multiplicity of the edges between flipped centres. At most a−1 leaves can flip in a bad row. For a=1 this leaves d. For a=2 the single internal edge has weight ≤ceil((d−1)/3)≤floor((d−1)/2), so the cut is ≥d. For a=3 the cut is ≥3d−2(d−1)−2=d. This proves the threshold away from the congruence subsequence too. If faults are charged per named pair rather than per physical copy, copies convey no new fault protection and the distinct-pair optimum applies under its stated hypotheses.
