# Prime-3 anchor and full terminal merging do not ensure a binary apex

Start from the [entire terminal parity shelf](https://github.com/eliottcassidy2000/abstract-structures/commit/27d3a98b87d0bdda3ec026448929912f47fa764d), the [million consecutive-prime prefixes](https://github.com/eliottcassidy2000/abstract-structures/commit/9616451f20d47be3dc934bb346fc32e4f8163dec), and the [actual-prime waiting obstruction](https://github.com/eliottcassidy2000/math/commit/db9559f80627998d27f08c4dc13f561fa4b0321c).

**Exact obstruction using only prime labels.** Take the prime subsequence
```
3, 5, 7, 11, 17, 29, 41, 43, 47, 53
```
with half-gaps (1,1,2,3,6,6,1,2,3). It starts at prime 3, and the full parity-to-height shelf of the last half-gap collapses before or at the apex of **every** prefix. The first eight half-gap apices are binary; the ninth equals 2. In that final prefix the shelf {1,3} merges at tick one (driver 2) to height 1. The remaining drivers are (1,4,1,1,0,0,0), so the merged section runs through 0,4,3,2,2,2,2. The equality persists but its common value escapes the binary range. This uses true prime labels but is not a consecutive-prime list. Inserting any single one of the five omitted primes (13,19,23,31,37), keeping everything else fixed, changes that final half-gap apex from 2 to 1; the resulting list still need not be consecutive.

For an initial right-edge tape d, adjoining half-gap g constructs the new right-edge tape by e_0=g, e_(j+1)=|e_j−d_j|. Its last entry is the prefix apex. For the alternate initial values use the exact parity-shelf endpoint recursion. Here are the exact results:
```
half-gap      1  1  2  3  6  6  1  2  3
merge tick    0  0  1  1  4  3  0  1  1
apex          1  0  1  1  1  0  0  0  2
```
For a complementary less-edited witness, deleting only 59 and 67 from all primes 3 through 83 also preserves terminal shelf collapse at every prefix. At 83 the shelf {0,2} merges at tick two to height 1 and still ends at 2. This witness has an earlier nonbinary apex at 73, unlike the short witness above.

## Marked binary condition is separate from the join

A binary common section with current value b∈{0,1} remains binary through the next fold iff c≤1+b. While this condition holds the [marked K4](gilbreath-marked-k4-contact-reset.md) computes the next bit b XOR (c mod 2) correctly. Without the height guard it still computes **parity** correctly, but cannot tell a driver 4 from 0 when b=0. In the short witness the first broken guard is exactly the step after the merged value reaches zero. A successful proof via the anchor must exclude such a post-merge jump (or prove it is subsequently repaired by the own-apex deadline); proving earlier agreement of integer lifts is not enough. This is a concrete distinction between compatibility of lifts and an integral boundedness condition, not a construction of absolute shtuki.

Archive cross-reads: [dyadic donor annuli](https://github.com/eliottcassidy2000/math/blob/bede7609a6a0d27941fcb95edd4500da379a8fbb/01-canon/theorems/THM-3343-shifted-donor-rotation-bisects-exactly-the-dyadic-annuli.md) separates parity eligibility from a repair before the correct deadline; [Syracuse twisted-circulant level operators](https://github.com/eliottcassidy2000/math/blob/5d754b1a67f494abf9143c5db8994c92a0e80016/01-canon/theorems/THM-4520-collatz-level-operator-is-a-gauss-twisted-circulant-with-spectrum-on-the-half-circle.md) separates a single-level contraction from a bound on a changing product; [migrating a unique Chan–Pak endpoint](https://github.com/eliottcassidy2000/math/blob/93418b2f4bd0c47f7114cd15a15d5180808dbb7c/05-knowledge/results/chanpak_bank_fusion_20261117/coupling/PROOF.md) shows what a truly composable endpoint certificate looks like, by preserving the single incoming return at every permitted stage. Here a merge marks an endpoint but says nothing about preservation of its height class.

**Consecutive-prime continuation.** On the actual prefix ending 131→137 the shelf {1,3} merges at 1, jumps to 4, and recovers to apex 1. Therefore a uniform prime proof cannot prohibit all post-merge jumps. The weaker sufficient condition needs at least H−1 ones after the last hot driver, where H is the largest post-merge driver. In the tested 11,299 consecutive-prime prefixes through 120,000, 5,060 genuinely merged shelves escape binary; all 7,659 hot-driver suffixes (including initial singletons) meet that sufficient bound. [Proof and finite census](https://github.com/eliottcassidy2000/math/blob/4ed4377bb1c4f720e504605d57cacc09961b491f/research/gilbreath_consecutive_prime_post_merge_excursions_and_suffix_budget_20261213.md). Keep merge compatibility, integer height, and the deadline separate when comparing to a shtuka; this is not an absolute-shtuka construction.
