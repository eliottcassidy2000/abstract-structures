# The joint Pascal-rib cost only sees the dyadic factor of the length

Extend the [sharp dyadic paired budget](gilbreath-dyadic-joint-rib-toll.md). For any length n=Bd, with B=2^k and d odd, among binary words of odd total parity the exact minimum of α wt(L)+β wt(R), for positive α and β, is

    min_{0≤j≤k} (α 2^j + β 2^(k−j)).

This is the cost of the dyadic factor, not the cost of the whole length. It is exact even when one edge is priced more heavily than the other.

## Compression and lift

Write a top index as Bj+i with 0≤i<B. Compress the word by XORing its d length-B blocks coordinatewise. The compressed word has odd total parity. The left edge at depth Bh+s is the lower Pascal transform on the low index s applied to the combination of blocks j whose binary digits are a subset of h, by Lucas. The d×d truncated lower Pascal matrix on h,j is triangular with diagonal one. Therefore the sum of all physical blocks is a fixed linear combination of the d block combinations, independent of the low index s. Each compressed left-edge bit is the XOR of a fixed subset of actual left-edge bits in its low-index column. In particular its weight is no larger than the actual left-edge weight. The same argument works on the reversed word: reversing and compressing commute. This gives the dyadic lower bound on both costs at once.

Lift an optimal dyadic word by repeating it d times. It retains odd total parity. For any h>0, the high-index Pascal combination uses 2^wt(h) identical blocks and vanishes in F2. Thus the only nonzero edge bits are at h=0, exactly the two dyadic reads. This attains both component weights without paying any repeated-block overhead.

## Equality at dyadic length

In the dyadic recurrence b=(u,v), equality in the branch where u ends in zero forces wt(v)=wt(u)+wt(v), since both lower-rank inequalities are averaged with strictly positive weights. So u=0. In the branch where u ends in one, equality forces Z'(u+v)=0 and hence u=v. Inductively every equality word is a coordinate-face indicator in b, and its physical top is a singleton. A singleton at binary index i gives left weight 2^(k−wt(i)) and right weight 2^wt(i). Thus the exact number at dyadic length is the sum of binomial(k,j) over minimizing j. No all-length uniqueness asserted.

The repeated-block construction explains why one cannot promote the square-root bound from dyadic scales to arbitrary full-run lengths using parity alone. An odd number of repetitions may carry no extra paired cost. This is a parity lower bound, not a claim that repeated positive gaps at the constructed locations are consecutive primes. The two-height numerical budget and real prime wall still require their separate marks.


## Separate budgets and equality for the odd factor

[Exact Pareto staircase and all equality words](https://github.com/eliottcassidy2000/math/blob/27fb699241c80187cfc156ebb2af01a8bbdba404/research/gilbreath_pareto_rib_budget_and_all_length_equality_20261214.md): budgets A,B are jointly feasible for odd total parity exactly when floor(log₂ A)+floor(log₂ B)≥v₂(n). This is stronger than the convex envelope of all weighted price tests. At n=2^k d the Pareto tapes are a singleton low address times a high-block progression b−1 mod b, where b is a power of two with 2b dividing d+1. The repeated-block lift is just b=1; each dyadic equality tape has v₂(d+1) full-length lifts. This can reject two staying budgets on the same run without claiming a wall spine must stay.
