# Endpoint and span pins leave only two terminal collisions, and neither occurs through 10^14

Start with the [all-width cap-14 recovery proof](https://github.com/eliottcassidy2000/math/blob/be986d521f41e698034d9e7d8fc8801ad74dbb6f/research/littlewood-gilbreath-pins-remove-cap-fourteen-collisions-all-widths.md), [hereditary comparison-and-parity recursion](https://github.com/eliottcassidy2000/math/blob/7ee82dc7fa804c7b71828235bb1bb6cc611b3d3c/research/fermat-gilbreath-parity-sign-collision-extinction-all-widths.md), and the [width-11 pinned distance audit](https://github.com/eliottcassidy2000/math/blob/7f25f041c7043e145c6ef0879845330c3424d246/research/heraclitus-gilbreath-width-eleven-pinned-arithmetic-distance.md).

At ordinary gap caps **16, 18, 20**, with at most two gaps above 8, the last admissible collision with exact endpoint and span pins is **width 18**. Its two unordered pairs are reversals of each other. Both swap the adjacent pair (6,3) with (8,1), or its reversal, in half-gap coordinates. Both have second-bit Hamming distance **50**, and each distinguishes the first positive hot depth. No one of their four words occurs in an actual prime block through **10^14**. Consequently, within that range and for starts above 31, the pinned trusted transcript determines the whole word at every width ≥18. This is an observation result, not a bound on the prime-2 wall.

| Half-gap word | All translations through the 37 wheel (starts >199) | Through the 199 wheel | All required sites prime |
|---|---:|---:|---:|
| 3 2 3 4 3 2 3 4 6 3 5 4 3 2 3 4 3 2 | 16436105 | 7050 | 0 |
| 3 2 3 4 3 2 3 4 8 1 5 4 3 2 3 4 3 2 | 16436114 | 7114 | 0 |
| 2 3 4 3 2 3 4 5 1 8 4 3 2 3 4 3 2 3 | 16436107 | 7158 | 0 |
| 2 3 4 3 2 3 4 5 3 6 4 3 2 3 4 3 2 3 | 16436085 | 7103 | 0 |

All four spans are 118. Starts ≤199 fail direct trial division for these words. At larger starts every remaining translation has a base-two strong compositeness witness at a required site. The test is used to disprove primality only. The forms of each admissible word still admit a Dickson-conditional realization after guarding all interlopers; a finite range exclusion does not rule out that prediction.

## Exact hereditary census

In the linked collision-pair recursion, do not apply the pins during expansion. At each width filter the completed pool by equal first and last gap and equal sum. For C=8,9,10 (half-gap cap), the last pinned rows are:
```
width                   12  13  14  15  16  17  18  19+
pinned unordered pairs  26  22  18  14   8   4   2   0
```
All displayed pairs distinguish the first positive hot depth. The unrestricted pools extinguish at widths 22,29,29 respectively. Keeping that larger pool is essential: a prefix/suffix of a pinned collision need not retain the pins. For actual prime starts >31, windows of width at most 29 are necessarily admissible; for longer words, the unpinned decoding on overlapping width-29 windows is sufficient.

## Finite primality audit

For each word form its cumulative ordinary offsets O. Start with residue 1 mod 2. Lift successively through primes 3,5,7,11,13,17,19,23,29,31,37; keep a residue precisely when every required site is nonzero modulo the added prime and the least representative plus the span is <=10^14. Iterate the resulting progressions, discarding starts <=199, and filter at primes 41 through 199. For each remaining start, test all sites for a base-two strong witness. The audit totals are given above. All arithmetic for translations is below 2^53; use exact integers for modular exponentiation. Every removal is justified by a proper divisor or compositeness witness, so no assertion that probabilistic primality alone proves primality enters the bound.

## Extension through the quadrillion

The identical four words are excluded when the last required prime is at most **10^15**. The four rows here are in the same order as the table above. Starts through 499 were checked separately by trial division and contain no full tuple. For larger starts the same residue lift through 37 suffices:
```
through 199: 71285, 71805, 71969, 71698
through 499: 4018, 3924, 3974, 3999
base-two strong compositeness witnesses: 4018, 3924, 3974, 3999
```
A faster but equivalent audit uses at most 135 possible stride indices k for each residue x_0 after 37, with x=x_0+k·7420738134810. For a further prime p and each value of x_0 mod p, precompute the bit mask of allowed k (all required sites remain units). Intersect the masks for 41 through 79 before iterating surviving indices; check the resulting starts through 499 and then apply the strong compositeness test. The small-start check and the comparisons x+118<=10^15 and x>499 are made on the actual translated integers, not on residues. The counts through 199, 499 and the last witness count are before imposing consecutiveness, which proves the same width-18 recovery result through 10^15.
