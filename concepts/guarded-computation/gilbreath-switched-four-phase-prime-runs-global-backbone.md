# Switched four-phase consecutive-prime runs: one global backbone

This extends the stationary [four-phase wheel](https://github.com/eliottcassidy2000/math/blob/ce418bee630889b65cd9da9d06321897d5f02a03/research/gilbreath-power-four-balanced-quarter-window-certificates.md) and the [actual-prime run transfer](https://github.com/eliottcassidy2000/math/blob/56a71acff1c51dd2c08a3c004b1d6a0df4d7cd8f/research/gilbreath-wheel-transfer-actual-prime-runs-and-converse.md). The amplitude can switch independently in each four-gap block. The center must remain the same.

Let the successive **half-gaps** of an actual consecutive-prime run be blocks `(g,g+d_k,g,g-d_k)`, where `0<d_k<g` and `0≤k<m`; there are `n=4m` full gaps, `n+1` primes. The offsets in block k are
```
8kg, 8kg+2g, 8kg+4g+2d_k, 8kg+6g+2d_k;
the final endpoint is 8mg.
```

## One backbone forces the center across every switch

For an odd prime p not dividing g, divide offsets by 8g mod p. The *first two* positions of every block form the same two intervals of residues, `[0,m-1]` and `[0,m-1]+1/4`. Their start points are separated in the two directions by `(p±1)/4` and `(3p±1)/4` with the signs chosen so both are integers. Thus both intervals together cover all residues if `3p+1≤4m`. If the starting prime exceeds p this is impossible, since the covered zero cannot be the prime p itself. Consequently every such odd p divides g, irrespective of all the d_k.

To obtain a uniform asymptotic with no initial-prime restriction, discard the initial whole blocks through the first block start above n. This loses at most pi(n)+4 gaps (or, conservatively, pi(n)+8): all primes before the crossing are at most n, plus at most one incomplete block. The retained number of gaps is n-o(n). The prime number theorem gives `log g ≥ (1/3-o(1)) n`. This also works if the marked entries are prime but not consecutive. At the actual consecutive-prime stage the interval has a gap ≥2g; the [Baker–Harman–Pintz bound](https://doi.org/10.1112/plms/83.3.532) therefore gives `n ≤ (63/40+o(1)) log X` for final prime ≤X. The assumption of a [Cramér-scale gap bound](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/2/1/93277/on-the-order-of-magnitude-of-the-difference-between-consecutive-prime-numbers) gives `n ≤ (6+o(1)) log log X`. These are not bounds for arbitrary unit-difference runs. This is a total-length charge, not the sum of independent wheel tests on separately restarted phases.

More generally, take marked backbone offsets only at the first two positions of a set J of blocks. The exact center test at p (with start above p) is forced whenever `(J mod p) ∪ ((J mod p)+1/4)=F_p`. This retains the named block indices; a mere count of surviving marks is not the same test.

## The converse construction gives actual seams, conditional on Dickson

Let d_0,...,d_(m-1) be any finite word of positive squares, in any order, or more generally any units-or-zero residue word for which `{0,2d_0,...,2d_(m-1)}` misses a residue at each odd prime ≤ n+1. Choose g larger than the amplitudes and divisible by all primes ≤ n+1. The whole concatenation is one admissible tuple: mod 2 every offset is even; at an odd small prime the offsets are precisely the union of 0 and the 2d_k, which for squares never contains twice a nonresidue; bigger primes cannot be covered by n+1 targets.

For each omitted integer offset t inside the span, choose a distinct fresh prime q_t larger than the span. Impose `a≡-t mod q_t` on the common start by CRT. No target collides mod q_t. Writing `a=A+Wk` gives a family of admissible linear forms: primes dividing W hit no target, and multiplication by W permutes residues at every other prime. Dickson's conjecture makes all targets prime simultaneously for infinitely many k, while all omitted positions are composite for large k. This is the covering-congruence method of [Banks, Freiberg and Turnage-Butterbaugh](https://arxiv.org/abs/1311.7003); their unconditional theorem selects a subset and does not prescribe this entire pattern. Consequently arbitrary power-four words can occur **end to end**, conditionally, even though two different nonzero amplitudes at a single start cannot both be the actual next gaps.

There is also an exact packing law. Consider two canonical four-phase runs with the same center g but different absolute amplitudes, each with a positive multiple of four gaps. Their intervals can share at most one prime. Three shared primes would supply two consecutive gaps, whose absolute difference identifies the amplitude. With exactly two shared primes the shared gap is the last of the earlier run, `2(g-d)`, and the first of the later run, `2g`, which differ. So q such runs with gap counts n_i need width at least `2g Σ n_i`. For positive square amplitudes the CRT construction, conditional on Dickson, achieves equality by making the runs abut. Concatenation then activates the total-length primorial charge above.

## Gilbreath transfer and what it loses

Each half-gap block plus the next g has first absolute difference exactly `(d_k,d_k,d_k,d_k)`. A bound on these anchored prime runs applies to that **specific preimage** of the constant-quartet tape. It does not apply to an arbitrary preimage: absolute differencing discards the comparison signs, and switching the center loses the global two-track backbone. This is one direction in which a prime-gap theorem informs Gilbreath without claiming the leading-unit conjecture.

## Three independent archive transfers

- [Weighted rank-five facet deficits](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2298-weighted-rank-five-facet-deficit-and-scalar-rank-six-harvest.md): preserve a named restricted face before trying to estimate the whole pattern. Here the first two slots alone force divisibility, so a face invariant survives arbitrary changes to the other slots.
- [Selected affine directions and Smith thresholds](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/affine_direction_sharp_full_order_threshold_teichmuller_20261210.md): preserve the selected support rather than a marginal size. The analogue here is the exact coverage test on J and J+1/4 for a sparse backbone.
- [AMM 12592 exact final-row miss](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amm12592_final_row_exact_miss_thm3028.py): an absolute capacity check and a parity check are different, and the final replay must use the surviving signed state. Here the quartet of absolute differences is not a signed preimage certificate.

Checked the cutoff for 1,728 pairs (m,p) with m≤100, and compared overlapping named-tape intervals at 613,800 small parameter/translation choices. The proofs above are not limited to these checks.
