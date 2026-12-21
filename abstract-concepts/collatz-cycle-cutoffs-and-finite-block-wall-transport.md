# Wall transport: discontinuous word counts, continuous exponential rate

**Object.** Positive real starting heights for two affine updates E(x)=x/2 and O(x)=(3x+1)/2, killed at x<=b. The exact Collatz comparison uses x=bA+B. Its affine maps are independent of b, while the wall is not.

**Exact finite scale.** The largest b supported by one finite word starting at b is the smallest B_j/(1−A_j) over contracting prefixes. Every positive finite cutoff is a minimum of a genuine odd-denominator rational Collatz cycle; the fixing prefix is legally determined because a wrong parity creates irreversible negative 2-adic valuation. Allowing equality at such a cutoff just inserts powers of its unique primitive return before the strict suffix. [Cycle/minimum proof](https://github.com/eliottcassidy2000/math/blob/c0aa9e69db04702252521e5d67d0479bb0c4a89a/research/gauss-collatz-continuous-cutoffs-rational-cycle-minima.md)

**Move.** Choose a finite time t before transporting the wall by δ. Compare the lower-wall orbit from x with the original-wall orbit from x+2^tδ. Their j-prefix height gap is at least δ, because every multiplier is at least 2^(-j). The two certificates are compared before taking a limit, not by coupling whole infinite trajectories.

**Quantitative form.** Put K_t(b)=sup_(x>b) P_b^t(x^q)/x^q. For 0<c<b,
```
1 <= K_t(c)/K_t(b) <= [1+2^t(b-c)/c]^q.
```
In particular log K_t is Lipschitz with constant q 2^t/a on each compact intercept interval [a,d], a>0. The same bound divided by t applies to log of the t-th-root upper rate. These are individual finite-block bounds, not a claim of the same Lipschitz constant for the limiting rate. A reusable certified nearby-parameter upper rate is
```
R(c) <= min_(t in checked depths) K_t(b)^(1/t) [1+2^t(b-c)/c]^(q/t).
```
The bound is still valid if K_t(b) is replaced by any verified upper bound. For example if one has K_t(b)<=C R(b)^t for all t, this yields R(b−δ)−R(b)=O_(b,C)(1/log(1/δ)), by t=floor(log2(1/δ)) and fixed b as δ→0. This logarithmic estimate is conditional on the uniform prefactor and need not be sharp. [Wall-transport and weighted-rate proof](https://github.com/eliottcassidy2000/math/blob/de1bc495929e1ea66999de70c9bdf0f3fc6a0fb0/research/gauss-collatz-continuous-rate-is-continuous.md) · [Compact uniform finite-block bounds](https://github.com/eliottcassidy2000/math/blob/f3a3b81503775574dcbcb05260091c66745e4572/research/nemenyi-collatz-continuous-rate-no-jumps.md)

**Transfers.** The first-hit Ferrers boundary keeps the first irreversible crossing, not the endpoint alone. The Pell mark calculation keeps the exact current phase but compresses old events into disjoint earlier digits. The same information rule applies here: keep the complete first-hit prefix to test one word, but keep only the smallest possible derivative to compare whole blocks across tolerances.

**Boundary.** Neither continuity nor exact finite-cutoff reconstruction determines the infinite parity address of one positive integer. A formal branch that never returns need not be a legal integer Collatz branch.
