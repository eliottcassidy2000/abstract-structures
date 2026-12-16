# Hermite law for the clean-tail factorization threshold

The [three-site bias bracket](https://github.com/eliottcassidy2000/math/blob/60ba3e5d7a99b1dccf47c20c225fb7e658282d04/research/ramanujan-gilbreath-clean-tail-repeated-root-boundary.md) has an all-degree explanation. The [all-order moment atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/6a4d60079825d0c0e5cf120345cfcc8d929f2b55/abstract-concepts/gilbreath-frozen-cohorts-all-order-sharp-moment-envelopes.md) controls finite-cutoff clearance; here the object is instead the limiting root geometry of the count distribution.

Fix \(n\ge2\), and initially have all \(n\) sites live with probability \(b\in(0,1]\), or none live otherwise. For primes \(p>X\) let the clean eligible count be \(a_p=p-L\), where \(L\) is a fixed number of protected residues and \(a_p>n\). Define
\[
 \lambda_X=\sum_{p>X}a_p^{-2},\qquad
 P_X(z)=\sum_{j=0}^n\binom nj z^j\prod_{p>X}\frac{1-j/a_p}{(1-1/a_p)^j}.
\]
The normalized infinite-tail polynomial for the mixture is \(1-b+bP_X\). There is an exact boundary \(b_*(X)\): a finite continuation gives a Poisson–binomial count iff \(b>b_*(X)\). The omitted case \(b=0\) is deterministic and always factors. Write \(\mathrm{He}_n\) for the monic probabilists' Hermite polynomial. Then
\[
 \boxed{1-b_*(X)\sim c_n\,\lambda_X^{n/2}
 \sim \frac{c_n}{(X\log X)^{n/2}},\qquad
 c_n=\min\{-\mathrm{He}_n(t):t\text{ a local minimum of }\mathrm{He}_n\}.}
\]
All those minima are strictly negative. The first constants, at \(n=2,3,4,5,6\), are \(1,2,6,4\sqrt6\,\sqrt{3-\sqrt6},15\). The asymptotic is for fixed \(n,L\) and \(X\to\infty\).

## Exact boundary

The horizontal-level criterion also appears in the [parallel all-degree calculation](https://github.com/eliottcassidy2000/math/blob/f7294105b7101d6fd5784d08f4a26fa304efd9c1/research/gilbreath-normalized-clean-tail-exact-root-repair-boundary.md); the new result here is the fixed-degree Hermite asymptotic as the start of the clean tail itself tends to infinity.

By the [strict infinite-tail root criterion](https://github.com/eliottcassidy2000/math/blob/67748395b215192d6ef593e922083770059e6d71/research/gilbreath-clean-tail-repeated-root-boundary-exact.md), \(P_X\) itself has \(n\) distinct negative roots (its starting count is deterministic). The mixture's \(n\) intersections with the horizontal level \(-(1-b)/b\) are simple and real exactly when that level is strictly above every local minimum. Every local maximum lies above zero, so it places no further constraint. If \(d_X\) is the shallowest depth among the negative minima, then \(b_*(X)=1/(1+d_X)\). Equality yields a repeated limit root and no finite repair.

## Hermite rescaling, with the cancellation kept

In fact
\[
 \lambda_X^{-n/2}P_X(-1+\sqrt{\lambda_X}\,u)\ \longrightarrow\ \mathrm{He}_n(u)
\]
coefficientwise. Here is a proof that does not discard termwise errors before taking the cancellation at \(-1\).

Put \(s_k=\sum a_p^{-k}\) and abbreviate \(\lambda=\lambda_X\). The log coefficient multiplier is \(-\sum_{k\ge2}s_k(j^k-j)/k\). By partial summation from the [prime number theorem](https://dlmf.nist.gov/27.12), \(\lambda\sim1/(X\log X)\). Hence \(\max_{p>X}a_p^{-1}=o(\sqrt\lambda)\), and \(s_k=o(\lambda^{k/2})\) for each fixed \(k\ge3\) by \(s_k\le \lambda(\max a_p^{-1})^{k-2}\). The same argument works on any sequence of clean banks satisfying this no-dominant-slot condition and \(\lambda\to0\).

Truncate the log at \(k=n\): for \(0\le j\le n\) its remainder is bounded by a constant depending only on \(n\) times \(s_{n+1}=o(\lambda^{n/2})\). Expand the exponential through degree \(\lfloor n/2\rfloor\), with remainder \(O(\lambda^{\lfloor n/2\rfloor+1})\). Each resulting product of factors of indices \(k_1,\ldots,k_\ell\) is a scalar of size \(O(\lambda^{D/2})\) times a polynomial in \(j\) of degree at most \(D=\sum k_i\). For \(D>n\) it vanishes at the desired scale without cancellation. For \(D\le n\), multiplying binomial coefficients by this polynomial in \(j\) applies the corresponding polynomial in \(z\,d/dz\) to \((1+z)^n\). At \(z=-1+\sqrt{\lambda}\,u\), the result is \(O(\lambda^{(n-D)/2})\) on compact sets. Any product using \(k\ge3\) therefore vanishes after division by \(\lambda^{n/2}\). Only powers of \(-\lambda j(j-1)/2\) remain. The top derivative in its \(r\)-th power supplies \(z^{2r}(d/dz)^{2r}\); lower derivatives again vanish in the rescaling. This leaves exactly
\[
 \sum_{r=0}^{\lfloor n/2\rfloor}
 \frac{(-1)^r n!}{2^r r!(n-2r)!}\,u^{n-2r}=\mathrm{He}_n(u).
\]
The proof also implies coefficientwise convergence, since the degrees are bounded. Hermite zeros are simple and real, and the critical points between them are simple by \(\mathrm{He}'_n=n\mathrm{He}_{n-1}\) and interlacing. The rescaled minima therefore converge in location and value, proving \(d_X\sim c_n\lambda^{n/2}\).

For locating the smallest Hermite depth without comparing all extrema, the differential equation gives
\[
 \frac{d}{du}\left(\mathrm{He}_n(u)^2+\frac{\mathrm{He}_n'(u)^2}{n}\right)
   =\frac{2u}{n}\mathrm{He}_n'(u)^2.
\]
Thus absolute heights at successive extrema increase as one moves radially away from zero on either half-line. Only the negative minimum closest to zero is needed. Unlike a one-site or pair-moment test, a flat all-live mixture is tolerated at defect order \(n/2\); in the continuum rescaling the same polynomial controls every root and the factorization threshold.

This is an infinite-bank limit for a finite-dimensional CRT count. It is not a claim about prime endpoints, the physical independence of sites, or Gilbreath's conjecture.
