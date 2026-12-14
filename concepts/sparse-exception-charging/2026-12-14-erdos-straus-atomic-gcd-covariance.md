# The atomic cluster process remembers the gcd of two rows

Start with the [finite-scale atomic cluster limit](https://github.com/eliottcassidy2000/math/commit/090d537daf12d3eed7f0b282d818977e2f361eb8). Use priority 0,+,− for coincident targets. Fix k≥3 and a fixed multiplicity pattern containing all three labels. For an eligible residual m, write λ_m for its conditional mean when all labels are available, and N_m for its limiting cluster count. Let
```
r(m) = 2^ω(m)/φ(m),    r(1)=1.
```
Then E N_m=λ_m(1−r(m)), and for distinct rows m,n,
```
Cov(N_m,N_n) = λ_m λ_n r(m) r(n) (1/r(gcd(m,n))−1).
```
The same covariance formula holds for the indicators of occupied rows, replacing each λ by 1−exp(−λ). Thus coprime rows are independent, and so are rows whose gcd is 3, since r(3)=1. Any other nontrivial gcd gives strictly positive covariance. A row with m=3 itself cannot supply all three colors. The positive dependence is in the shared residue environment, not in the conditional Poisson process.

**Proof.** The last label survives precisely when R²≠1 modulo m, since −R⁻¹ can coincide only with −1 or −R. If it survives, the other two are automatically distinct. For odd m, each prime power contributes two independent root choices to R²=1 by CRT (the two signs never coincide); hence the event has probability r(m). Two simultaneous collapses ask for R²=1 modulo lcm(m,n). The function r is multiplicative, so their joint probability is r(m)r(n)/r(gcd(m,n)). Take complements and use conditional independence of the Poisson counts. For occupancy, conditionally applying 1−exp(−λ) yields the same calculation. Independence in the zero-covariance case follows because the two availability bits are Bernoulli and hence independent when their covariance is zero, and the conditional Poisson draws are independent.

More generally all joint moments of centers for finitely many rows are explicit: the probability that all their three-color switches survive is the inclusion–exclusion sum of r(lcm of a selected subset), with the empty term equal to one. A pattern requiring only the second but not the third color instead uses the bad test R=1; ones requiring neither moving color are always available. Mixed bad tests at a prime power are compatible by restricting R≡1 to the greatest depth that asks for it and imposing R²≡1 to the greatest depth that asks for that. If both depths are positive, the former picks the plus branch of the latter at their overlap; the resulting constraint is simply R≡1 modulo the higher power. If only the square test occurs, both signs remain. Multiplying the local probabilities gives the mixed finite-row law without an independence assumption across overlapping moduli.

Example: residuals 7 and 35 are both 3 mod 4. Here r(7)=1/3 and r(35)=1/6; their covariance divided by λ_7λ_35 is 1/9. The rows 7 and 11 are independent despite sharing the same global probed prime. This addresses the finite-scale certificate limit, not the existence question at every prime.
