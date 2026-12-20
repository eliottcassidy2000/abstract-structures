# The exact three-gate mean has at most three candidate profiles

The [2/3 universal activity cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/3abd61445e8f90da0edc6f465340a878ad4b02a4/abstract-concepts/gold32-three-gate-mean-activity-transition.md) can be turned into an exact finite-dimension design rule **at every activity**. Write P_j for return probabilities of the lazy symmetric walk of activity q, and let d_i be the three pairwise Hamming distances between the gates. For 0<q<1 there are no optimal constant columns, so the distances sum to 2m; outside the feasible list omit a distance larger than m or a zero distance. The table gives all potentially optimal triples up to permutation:

| Dimension | Candidate distance triples | Selection |
| --- | --- | --- |
| m=3k | E=(2k,2k,2k), A=(2k−1,2k,2k+1), B=(2k−1,2k−1,2k+2) | Use E below q_(2k−1); E and A tie there. Above it use A or B according as P_(2k+1) is smaller or larger than P_(2k−1); ties allow both. |
| m=3k+1 | A=(2k,2k+1,2k+1), B=(2k−1,2k+1,2k+2) | Same comparison of P_(2k+1) and P_(2k−1). |
| m=3k+2 | A=(2k+1,2k+1,2k+2) | A is uniquely optimal up to permutation. |

Here q_j is [the odd return threshold](https://github.com/eliottcassidy2000/math/blob/937d3356a1c2637def38f17e708281b32369e345/research/cauchy-gold32-lazy-walk-return-threshold-ladder.md) defined by P_j=P_(j+1). For m=3, B is infeasible. This is an exact rule using one comparison of explicit polynomials; it does not require assuming the comparison above q_j has only one zero.

## The two parity inequalities that eliminate every remote profile

Put A_j=P_j+P_(j+1). For every activity 0<q≤1:
1. A_j>A_(j+2), on each parity;
2. A_j>A_(j+1) for even j, and A_j>A_(j+3) for odd j.

The even assertions, and the case q≤1/2, follow directly by integrating powers of x=1−q+q cos θ (an even power is nonnegative, and A_j−A_(j+1)=P_j−P_(j+2)). For the odd assertions at q>1/2, set r=2q−1 and use the density proportional to `1/√((1−x)(x+r))` on [−r,1]. The differences A_j−A_(j+k) are integrals with factor x^j(1+x)(1−x^k). Compare positive and reflected negative contributions, dividing each by the common beta integral B=∫₀¹ y^j√(1−y)dy.

For k=2 the positive part divided by B is at least `1+(3/2)(j+1)/(j+5/2)`, by (1+y)^(3/2)≥1+(3/2)y and r≤1. The negative part divided by B is at most
```
√2 r^(j+1/2) [ 3/(2j+5)
    + 2(1−r)(j+1)/(j+5/2)
    + 2(1−r)^2 (j+1)(j+2)/(j+5/2) ].
```
This is obtained by x=−ry, using √(1+ry)≤√2 and expanding (1−ry)². For j≥3 the three terms after taking the supremum of the relevant r factors are bounded by 3/11, 2/7 and 32/49, respectively. Use r^λ(1−r)^i≤(i/(eλ))^i, λ=j+1/2, e>2 and √2<3/2. This total is below 2, while the positive lower bound exceeds 2. For j=1 direct binomial expansion gives A₁−A₃=4(1−q)^3 q+(1−q)q³/2+q⁴/8>0.

For k=3 the positive part divided by B is at least the beta average of 1+y+y², hence at least 41/21 (attained at j=1 for the average). The negative part is at most `√2 r^(j+1/2)[1+2(j+1)(1−r)]`, using (1+x³)/√(1+x)≤√2 for 0≤x≤1. This expression is maximized at r=1−1/(2j+2), where it is at most 2√2 exp(−3/8)<41/21. These comparisons prove both odd inequalities.

## From parity to the table

The mean objective is to maximize Σg_q(d_i), with g_q(j+1)−g_q(j)=qP_j. Since its two-step increments are qA_j, the first inequality makes g_q strictly concave on each parity lattice. The all-even triple is therefore the balanced even triple. For the two-odd case, fix the even distance e and balance the two odd distances. Raising e by two at the expense of the larger odd distance o changes the reward by q(A_e−A_(o−2)).

As e grows, A_e strictly decreases while A_(o−2) is nondecreasing because o does not grow. The two cross-parity inequalities bracket the sign change: for m=3k, e<2k improves when increased, and e>2k+2 improves when decreased; for m=3k+1 the same bracket holds; for m=3k+2 only e=2k+2 can win. These claims can be checked at the two bordering steps: the strict left comparisons use A_even>A_(even+1), and the strict right comparisons use A_odd>A_(odd+3). Across the remaining neighboring candidates the difference is exactly q(P_(2k+1)−P_(2k−1)). For m≡1 or 2 mod 3, the best all-even triple is beaten by A via the move (2k,2k+2)→(2k+1,2k+1), since P_(2k)>P_(2k+1). For m=3k the move E→A gains q(P_(2k)−P_(2k−1)), and when that is nonpositive B cannot win because P_(2k)>P_(2k+1). This proves the exact rule, with coincident/infeasible tiny profiles omitted.

All results concern the abstract three-gate model. They do not assert existence of extra Gold32 charts.
