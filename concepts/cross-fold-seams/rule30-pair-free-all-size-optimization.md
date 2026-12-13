# Pair-free Rule 30 banks: finite availability and arbitrary prices

Input: [the all-optimal imbalance classification](https://github.com/eliottcassidy2000/math/commit/45ca74cd285a058b6a5faaf26a91e2261085b33d) and [the multicolumn seam model](rule30-multicolumn-phase-bank.md), with eight registers and at most one parity represented at a given register. The classification prices any bank at the unbounded optimum, but says nothing when all those vectors exceed the available cells. The local bias makes this missing case a direct cyclic DP.

At register i let C_i(d) be the cost of the cheapest |d| physical cells of the parity named by sign(d); C_i(0)=0 and unavailable values have cost infinity. Nonnegative prices are sufficient, and a fixed-size version can handle arbitrary individual prices. The finite domains are [−B_i,A_i], where B_i and A_i count odd/even available cells. Let S be total available cells over the eight registers. Target separation h means
```
 N=Σ|d_i|; D=Σd_i;  |−D+2(d_i+d_(i−1))|≤N−2h for all i.
```
Enumerate N from 2h through S and integer totals D from −N to N with the same parity as N. For each trial fix d_0. Walk registers 1 to 7, storing (previous d, subtotal Σd, subtotal Σ|d|) and the minimum cost. A transition merely checks the local adjacent-sum band set by (N,D,h), then adds C_i(d_i) and updates both sums. At the end check the two totals and the wrap constraint for d_7+d_0. Minimize over all trials, or take the first attainable N when minimizing cardinality first. A predecessor trace gives the actual cells. The same recurrence can count placements by storing count sums and multiplying by the relevant register binomials instead of prices. The work is polynomial in S for explicit cells, and it allows an genuinely optimal larger bank rather than merely ruling out the smallest patterns. It is pseudo-polynomial when huge capacities are given in binary rather than listing cells.

For a sharp example, suppose only the four even-numbered registers can be used, and those four registers supply *only one common spatial parity*. Then D=N, and each inequality forces d_i≥h, so N≥4h; the uniform solution attains it. Thus even finite symmetry of physical availability can force a strictly larger bank than the unrestricted one.

This is the pair-free pure-phase model, not recovery of an arbitrary Rule 30 trace.
