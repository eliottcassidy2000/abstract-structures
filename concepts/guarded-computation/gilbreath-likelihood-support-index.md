# The support edge reads reciprocal order mass

Start from the [unconditional normalized product law](https://github.com/eliottcassidy2000/math/commit/62c48b3cdc394c57ed3703ada57e01ab1ada1355) and the [one-origin decoder](https://github.com/eliottcassidy2000/abstract-structures/commit/94c1d21df47cde2b59420558c6e7297248357222). Their limiting law has a particularly sharp diagnostic invisible to its mean: a strictly positive lower support edge exists if and only if
`Σ_{p odd non-Artin} ord_p(2)/p² < ∞.`
Its upper support edge is unconditionally infinite. These are statements about the limiting wheel likelihood, not about occurrence of prime packets.

Let t=ord_p(2), m=p−t. The full clock for a fixed non-Artin p leaves m≥(p+1)/2 vacancies. Write g_p=log R_p. All three outcomes j=0,1,2 have positive probability, and the minimum a_p is at j=2, the maximum b_p at j=0. The exact lower defect is
`−a_p = ∫_{1/p}^{1/m} 2/(1−2x) dx + log((1−1/p)²/(1−2/p)).`
The first term is comparable to t/p², the second to 1/p², uniformly (odd non-Artin primes here have m≥3). Hence −a_p≍t/p². The upper excursion b_p=−2log(1−1/p)≍1/p; the primes 1 mod 8 are all non-Artin and supply a divergent reciprocal-prime sum.

For completeness, let S=Σg_p (the independent series, convergent since E g_p=O(p^-2), Var(g_p)=O(p^-2)). The remaining tail after any finite wheel tends to zero in probability, independently of the finite wheel. Force every local outcome in the wheel to attain its minimum: this has positive probability even though it can be extremely small; then intersect with |tail|<ε by taking a sufficiently large wheel. It follows that ess inf S=Σa_p (allow −∞), since when the sum is finite each partial sum is bounded below by Σa_p. The identical maximum argument gives ess sup S=Σb_p=∞. Exponentiation gives the stated lower-support criterion and an unbounded upper support. On the normalized law weighted by L=exp(S), the support is identical since L>0 a.s., so the same criterion applies with the marked origin.

The lower edge detects order *mass*, not simply how many primes are non-Artin. For instance, any divergent harmonic family of non-Artin primes with residual index bounded by a fixed constant would force the edge to zero. Without such an input this note gives the equivalence, not a value of the edge. Either way, a deterministic lower bound bounded away from zero cannot be inferred from the all-real-moment limit.
