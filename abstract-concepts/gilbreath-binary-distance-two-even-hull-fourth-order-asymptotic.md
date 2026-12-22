# Binary distance-two optimal banks: fourth-order failure asymptotic

**Proved, complete latent single-high binary model.** This extends the [even noncrossing-hull census](https://github.com/eliottcassidy2000/abstract-structures/blob/dcfb24f9928f0f96d3466c0919687e2ad5030fc0/abstract-concepts/gilbreath-coarse-binary-clean-width-and-even-cumulant-bank-count.md) and uses the short-closed-interval strategy in [Cauchy's fixed-defect expansion](https://github.com/eliottcassidy2000/math/blob/d584fcc267c8919a4d7cabbc99ad944e7f0680aa/research/cauchy-gilbreath-noncrossing-fixed-defects-second-order-triple-correction.md). Let n=T be the even number of transitions. Choose a uniformly random physical degree-two bank on them (optimal count n), without or with the ground among those transitions. Then the probability of binary failure in BOTH models is

    n^(-2) + (9/2)n^(-3) + (49/2)n^(-4) + O(n^(-5)).

In particular the binary decoder succeeds with probability approaching one, although the full-location problem with marked ground has an additional leading failure mode from the closed double pair. This is not an actual-prime distribution result.

## Neutral ground

Let m_n=n! a_n count simple labelled 2-regular graphs on n vertices. Their ordinary normalized series is
    A(z)=Σ a_n z^n = (1-z)^(-1/2) exp(-z/2-z²/4).
Expansion of the analytic exponential at z=1, and the central binomial coefficient expansion, give
    a_n= e^(-3/4)/sqrt(pi n) [1-5/(8n)+c_2/n²+O(n^-3)].
Indeed the analytic factor is e^(-3/4)(1+(1-z)+O((1-z)²)); the coefficient ratio of (1-z)^(1/2) to (1-z)^(-1/2) is -1/(2n-1), supplying -1/(2n) in addition to the central binomial -1/(8n). The second-order coefficient exists by one further Taylor term; it cancels in the fixed-shift ratio.

Failure means an odd closed cyclic interval. Take the shorter side, of odd size <=n/2. A specific interval of length l is closed with probability m_l m_(n-l)/m_n (m_1=m_2=0). The coefficient estimate gives O(1/binom(n,l)) uniformly for 3<=l<=n/2, since a_l a_(n-l)/a_n is bounded. The sum over all starts and lengths l>=7 is O(n^-6): isolate l=7, then bound n possible lengths by the reciprocal binomial at 8. Thus only triangles and five-cycles matter through order four.

The expected number of closed triangles is
    n m_(n-3)/m_n = [(n-1)(n-2)]^(-1) a_(n-3)/a_n.
The ratio is 1+3/(2n)+3/(2n²)+O(n^-3), since 27/8 + 3(-5/8) = 3/2. Multiplication gives n^-2 +(9/2)n^-3+13 n^-4+O(n^-5).

Two different closed triangle intervals must be disjoint. There are n(n-5)/2 unordered placements, so their second inclusion-exclusion term is (1/2)n^-4+O(n^-5). Three or more triangles cost O(n^-6). A closed interval of length five must be a 5-cycle (3+2 is impossible). Its 12 cyclic graphs give expected count 12n m_(n-5)/m_n=12n^-4+O(n^-5). Coinciding triangle and five-cycle events must be disjoint, as must two distinct closed 5-cycles; their total pairwise contributions are O(n^-6) or smaller. Thus the coefficient is 13-1/2+12=49/2. The omitted odd lengths and higher inclusion-exclusion terms satisfy the claimed remainder.

## Transitional ground

Without a double pair the four physical endpoint lifts are constant over simple graphs. With a double pair, the other member is uniformly one of n-1 possible partners of G, and the graph on the other n-2 vertices is uniform simple 2-regular. The relative count of this branch to the no-double branch is
    (n-1)m_(n-2)/(4m_n)=O(1/n).
To prove absence of a correction through n^-4, we only need equality of the conditional failure probabilities through n^-3.

A triangle cannot contain G; there are n-3 possible consecutive triangle intervals. Its other marked partner must avoid the three positions, probability (n-4)/(n-1). Hence expected closed triangles conditional on a double pair:
    [(n-3)(n-4)/(n-1)] m_(n-5)/m_(n-2)
    = [(n-1)(n-2)]^(-1) a_(n-5)/a_(n-2)
    = n^-2 + (9/2)n^-3 + O(n^-4).
Pairs of triangle events cost O(n^-4). Odd closed intervals of length >=5 that avoid G require the partner also outside; their bound is O(1/binom(n-2,l)); summing over starts gives O(n^-4). Intervals containing G must contain the double partner; at length l there are l starts, partner probability (l-1)/(n-1), and the remaining closed l-2 set on n-2 vertices has probability O(1/binom(n-2,l-2)). Length five gives O(n^-4); length seven gives O(n^-6); lengths nine through n/2 summed using the binomial at seven give O(n^-5). Consequently the conditional difference between the branches is O(n^-4). Weighting by the O(n^-1) double probability changes only order five and higher. This proves the same fourth-order coefficient 49/2 with either ground type.

## Exact finite sequence crosscheck
Using the even-cumulant recursion from the previous census, the values of n^4(P_fail - n^-2 - (9/2)n^-3) for neutral/transitional ground are:
- n=10: 39.569373, 40.327950
- n=20: 43.463674, 43.940464
- n=40: 30.213465, 30.360220
- n=60: 27.917949, 28.004940
- n=80: 26.943849, 27.005634
The convergence is slow; the coefficient is proved by the interval calculation, not fitted from these values.

## Three historical lenses
- [August four-dimensional Kakeya focal selector]( https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/four-dimensional-kakeya-focal-selector-quadratic-carrier-and-atlas-seams-2026-08-26.md ): the monic focal determinant has three exceptional times but directions alone do not fix the affine union. Here local cycles are genuine closed intervals; merely counting cycle lengths without physical placement would miss the small obstruction.
- [July hypergeometric signature numerical scout]( https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/Sk-elementary-locus-is-the-quadratic-transformation-signature-not-CM-level-opus-S4.md ): the note's unsuccessful finite PSLQ tests are numerical observations, not proofs of irreducibility. Similarly the fourth-order finite residual overshoots; the coefficient must come from the analytic expansion and explicit error.
- [June anti-Poisson coverage coimage]( https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/anti-poisson-coimage-atlas-s604.md ): the inclusion-exclusion tower rather than raw marginal dangerous-arc totals controls the zero-depth mass. Here the first nontrivial collision correction is precisely the pair of disjoint closed triangles.

No conclusion about Gilbreath's leading wall or prime adjacency follows.
