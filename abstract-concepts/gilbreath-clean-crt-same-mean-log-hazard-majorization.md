# Same-mean CRT tails: balancing prime hazards helps every convex count score

This compares **two collision-free wheel banks**, not a wheel with a binomial surrogate. It starts from the [cap-83 named-address switch](https://github.com/eliottcassidy2000/math/blob/fb19bc929a48669b641ede4a73b6d555da2060a8/research/gilbreath-shift-thirty-weighted-cap83-and-exact-tail-thinning.md) , agrees with the [parallel two-wheel majorization proof](https://github.com/eliottcassidy2000/math/blob/85ffe209a4ac2eec6dde0a6670da57ecf58d39fb/research/gilbreath-clean-crt-tail-equal-mean-majorization.md), and is complementary to the [Poisson-binomial representation](https://github.com/eliottcassidy2000/math/blob/592417764730d9f68a13ad95f8375a0f3c44922b/research/gilbreath-collision-free-tail-exact-poisson-binomial-law.md).

For a fixed initial count \(m\), a slot of strength \(x\in[0,1/m]\) removes one survivor from count \(j\) with probability \(jx\). In a physical CRT wheel \(x=1/a_q\). Write \(h=-\log(1-x)\); the individual survival probability after the whole bank is \(\exp(-\sum h)\). Pad with zero slots to compare banks of different lengths.

**Theorem.** If the vector of log hazards for bank A majorizes the one for bank B (A is more concentrated, with the same total), then \(N_A\le_{\rm cx} N_B\): every convex function of the survivor count has weakly larger expectation under B. In particular the more balanced bank has weakly greater complete-clearance probability. In addition
\[
 d_{\rm TV}(N_A,N_B)\le \operatorname{Var}(N_B)-\operatorname{Var}(N_A).
\]
Neither comparison needs real-rootedness. They remain valid for any common initial count distribution supported on \([0,m]\) if the tail strengths do not depend on its draw.

**Proof.** The count operators \(I+xD\), where \(Df(j)=j[f(j-1)-f(j)]\), commute. Move the two slots being balanced to the end and condition on the incoming count \(j\). With \(x+y-xy\) fixed, increasing \(xy\) by \(\delta\) adds \(j(j-1)\delta\) each to the masses at \(j,j-2\) and removes twice that mass from \(j-1\). At \(j<2\) the two-step laws coincide. This follows either from the two-removal probability \(j(j-1)xy\) and the fixed mean, or directly by multiplying the kernels. For log hazards \(h,k\) with fixed sum, \(xy=1-e^{-h}-e^{-k}+e^{-h-k}\) strictly increases as the pair is balanced. The three-point transfer proves the convex claim. Its conditional TV cost and second raw moment increase are both \(2j(j-1)\delta\). Average over the incoming count and use the triangle inequality. The usual [pair-mixing characterization of majorization](https://link.springer.com/book/10.1007/978-0-387-68276-1) gives the general comparison; the equal means convert second moments into variances.

For the convex indicator of zero, the gain of one mixing is exactly \(2\delta\Pr(j=2)\), where \(j\) is the survivor count after all other slots. Thus the comparison tells exactly when a single balancing move strictly helps complete clearance, as opposed to only increasing variance.

**Extremizers.** With a fixed total \(H\), \(n\) slots and a common log-hazard cap \(c\), the equal bank \(H/n\) maximizes every convex score. A bank packed at \(c\) with one remainder and then zeros minimizes every convex score. These are exact in the continuous strength relaxation, not claims that the extremal strengths come from primes. Splitting a slot into two equal log hazards is itself a balancing step against a padded zero. As all slots become infinitesimal at fixed \(H\), the factorial moments converge to \(\binom{m}{r}e^{-rH}\), giving the independent-site binomial as the limit from below in convex order.

The TV constant 1 is sharp: start with deterministic count 2 and compare two single-pair banks at the same total log hazard, with no other slots. The three-point mass transfer is then the whole law.

## Published 39-site row, before processing its active primes

Retain the named top row selected by the cap-83 wheel, but apply only the 253 primes through 2011 that are clean on that original 39-site set. This deliberately conditions on the start of a clean-only experiment, not on a random active-prime prefix. The realized smallest eligible-residue count is 182 and \(H\approx0.328898943\). Holding \(H\) and the 253-slot budget fixed gives:

| Clean-only bank | Complete clearance |
|---|---:|
| Packed at the observed strength cap \(1/182\) (60 nonzero slots) | \(9.07035\cdot10^{-28}\) |
| Physical clean bank | \(1.04706\cdot10^{-23}\) |
| Equal strength, 253 slots | \(3.05322\cdot10^{-23}\) |
| Independent-site binomial, infinite dilution limit | \(2.85989\cdot10^{-22}\) |

The equal finite bank wins by about 2.92, not the binomial's 27.3. If the strength cap is relaxed to the stochastic ceiling \(1/39\), the most concentrated bank has only 13 nonzero slots and cannot clear. This threshold is a literal count of distinct removal opportunities, not a fitted prime-frequency law.

To reproduce, start with \(R=\{1,\dots,334\}\setminus E\), where \(E=(0,30,62,99,137,167,215,245,275,305,335)\). Retain \(r\) only if \(69797929287393764063439298823113+2r\) avoids zero at every odd prime through 83. For primes \(83<q\le2011\), retain \(q\) precisely when all residues of \(R\) are distinct and outside \(E\bmod q\); use \(x_q=1/(q-|E\bmod q|)\). In each bank start \(P_m=1\) and update \(P_j\leftarrow(1-jx)P_j+(j+1)xP_{j+1}\) in increasing \(j\). All four rows share the same true mean of that experiment.

**Scope.** Same-mean majorization does not rank incomparable hazard vectors, and does not justify dropping active-prime residue partitions. No statement about actual prime endpoints or Gilbreath follows.
