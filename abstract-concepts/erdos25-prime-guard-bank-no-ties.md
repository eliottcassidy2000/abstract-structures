# Distinct prime reciprocals have one optimal omitted-one bank

The [all-weight formula](erdos25-omitted-one-pair-guards-all-weight-prefix.md) and [prefix convexity](erdos25-omitted-one-guard-prefix-single-turn.md) allow two adjacent minimizing prefixes for arbitrary distinct real weights. Actual reciprocals rule out the tie.

**Kept arithmetic mark:** clear the odd denominators without dropping mod 4. The doubled matching cost is t modulo 4 at even prefix length t and odd at odd t. After multiplying by the neighboring normalization factors, the adjacent-price comparison numerator is always 2 modulo 4. The same argument applies to any positive rational weights of one common 2-adic valuation after scaling.

**Prime 2:** It can only be appended as the heaviest weight. A new weight at least (t−1)/(t−2) times the previous heaviest raises the bill for distinct weights; the bound follows by charging the old odd-triangle correction to unused or surplus gap terms. Thus 2 is discarded whenever there are at least five primes. In a four-prime packet its final step has odd comparison numerator, so cannot tie either.

[Proof and 48,126 exact comparisons](https://github.com/eliottcassidy2000/math/blob/34b853d897a3f9e3cec7bd75ab1f27eb0ebd0160/research/erdos25_prime_reciprocal_omitted_one_optimum_is_unique_20261214.md). Uniqueness concerns the finite fractional certificate, not the density in Erdős #25.
