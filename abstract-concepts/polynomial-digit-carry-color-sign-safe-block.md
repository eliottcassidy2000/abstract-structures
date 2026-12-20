# Polynomial carries and sign-safe difference blocks

- **Carrier:** increasing marked positions, each encoded by a linear term and fixed polynomial residue digits.
- **Mark:** the common bin of each low digit, and the signs of the first nonconstant signed differences.
- **Move:** lift a modular finite difference to zero by bounding its carry; then pass to a block avoiding the real roots of the lower differences.
- **Read:** the top two surviving entries are equal. Without the sign mark, equality of polynomial jets alone does not give the absolute-difference statement.
- **Composition:** the carry bins can be read in parallel across digits; sign guards are applied only after integer interpolation. Compare [across-fold seams](../concepts/cross-fold-seams/README.md) and [local update versus global read](../concepts/local-update-global-read/README.md).
- **Scope:** [proof and replay](https://github.com/eliottcassidy2000/math/blob/557a8e98f0fe2399c628ad7e8741cf4c415a544c/research/nemenyi-gilbreath-polynomial-digit-host-density-barrier.md) shows zero density for fixed-degree residue-digit hosts, not for unrestricted hosts or consecutive primes.

## Exact six-site prime-wheel budget

The sharp six-site exception to the cubic collision lemma is compatible with the prime wheel. In physical units its least admissible span is **170**, attained by two shapes up to reflection:
```
(0,38,50,60,92,170)
(0,42,56,66,96,170)
```
Every five-subset passes the positivity and distinctness tests. Here admissibility means that no prime is covered by the six offsets. It is not a primality claim.

For a reproducible exact minimum, use half-gaps a,b,c,d,e. Cubic interpolation is equivalent to the gaps being quadratic, so d=3c−3b+a and e=6c−8b+3a. Loop over positive a,b,c with a+b+c≤85, retain positive d,e and total ≤85, form the six cumulative offsets starting at zero, reject if their reductions cover mod 3 or 5, and test each one-point deletion by iterating adjacent absolute differences. There are exactly four survivors (two reflection pairs), all of total 85. The mod-2 test is automatic after doubling; primes ≥7 are automatic because there are only six marks. Existence at span 170 makes the finite search complete.

The early sieve found no example below 4,000,000. Two later unconditional witnesses attained spans 180 and 170. The [span-170 certificate](https://github.com/eliottcassidy2000/math/blob/820b9025856ecd51c00c2c10423015fac1ee5731/research/nemenyi-gilbreath-six-cubic-minimum-170-and-shape-density.md) realizes the wheel minimum on actual consecutive primes, starting at 330,304,769, and gives the asymptotic shape count. The first pattern in the display above is its reflection. For each displayed admissible template, Dickson's conjecture would give infinitely many actual consecutive realizations: assign each unmarked even offset a different helper prime >170, force that offset to be divisible via CRT, and apply Dickson to the marked linear forms on the resulting progression (the parity class is fixed odd). Congruence at a helper prime cannot also cancel a marked point, since the difference is nonzero of magnitude ≤170. This conditional direction does not imply any new boundary constraint in Gilbreath's conjecture.

## From a root count to a root ledger

A sign-changing root at difference order r can spoil at most d+1−r windows of d+2 points. Integer roots either give a zero in a still eligible window or add no charge. [The quartic proof](https://github.com/eliottcassidy2000/math/blob/209f1e402f2c6c10759a8da9bef3f1d80e948f56/research/nemenyi-gilbreath-quartic-exact-fourteen-site-threshold.md) makes the resulting budget sharp through degree four. [The quintic proof](https://github.com/eliottcassidy2000/math/blob/b909b3756aebd11842841dd6c108c4840a23adf1/research/nemenyi-gilbreath-quintic-twenty-five-site-threshold.md) shows why counting the roots independently is no longer sharp: forward-difference interlacing and the root centroid together forbid an apparent full covering. Thus the exact thresholds are 4, 7, 14 and 25 for degrees two through five. The quartic and quintic sharpness examples are polynomial charts, not actual consecutive-prime results.
