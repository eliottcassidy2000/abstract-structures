# The smallest cyclic doubling lift of the three-cap Fano example is C21

The [product-group construction](https://github.com/eliottcassidy2000/abstract-structures/blob/5487ccdedd7cf9bdefe500fa609ccd049d06e78b/abstract-concepts/three-orbit-fano-leakage-forces-three-atoms.md) uses an intact character axis to force support on a seven-cycle, and then reads the three absolute frequencies in distinct doubling orbits. This same test has an exact cyclic lift criterion.

For any odd N divisible by 7, use the group C_N with doubling on the dual. Mark every character divisible by 7 good; this entire good subgroup forces support onto a coset of the subgroup of order 7 (the multiples of N/7). The projected character index there is its residue mod 7.

**Criterion.** Three distinct doubling orbits supplying the absolute frequencies 1, 2 and 3 on that subgroup are available iff N has a prime factor other than 7. In that case choose marks 1 and −2, which lie on distinct orbits by reduction mod 7, and choose c≡3 mod 7 divisible by a prime ℓ|N with ℓ≠7. The Chinese remainder theorem gives c. Its orbit remains divisible by ℓ, so neither earlier orbit can meet it. Mark just one character good per selected orbit, omitting all other nonvertical characters, and apply the three caps of the product-group construction unchanged.

If N=7^e, all characters with nonzero projection are units. Doubling has order 3·7^(e−1) on this group: ord_7(2)=3 and v₇(2³−1)=1, and one more factor 7 in the exponent raises that valuation by one by the binomial theorem. Thus the units are partitioned into exactly two doubling orbits, too few for three separately budgeted marks by this construction.

In particular C21 with marks 1,19,3 is the smallest odd cyclic doubling lift of this seven-subgroup design. It has 3 cosets and 14 Fano triples per coset, hence 42 nonconcentrated solutions. This is a lift criterion for these three frequencies on an order-seven subgroup, not a classification of all possible orbit-budget counterexamples.
