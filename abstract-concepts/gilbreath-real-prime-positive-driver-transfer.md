# A one-transfer ambiguity realized by two actual consecutive-prime windows

[Parmenides's driver edit-radius](https://github.com/eliottcassidy2000/abstract-structures/blob/86e8b89188974c51e0286941a6697042ec7536ac/concepts/local-update-global-read/gilbreath-fixed-sum-parity-hole-edit-radius.md) supplied an edited board whose first driver became zero. The following pair keeps even the first *raw* half-gap fixed, and each side really occurs in consecutive primes.

| actual consecutive primes | historical half-gaps | right-edge driver | next half-gap | final fold |
| --- | --- | --- | --- | --- |
| 2579,2591,2593,2609,2617 | 6,1,8 | 8,7,2 | 4 | 1 |
| 23159,23167,23173,23189,23197 | 4,3,8 | 8,5,4 | 4 | 3 |

The driver transfer moves exactly two units from the middle coordinate to the last. It preserves all driver parities, the driver sum 17, the aperture endpoint 18, the raw last half-gap 8 and historical gap cap 8. The two original absolute-difference triangles also have the same named sign word (-,+,+) before the append: both right minus left row-0 comparisons have signs (-,+), and the two resulting values are increasing. Raw half-gap parity is identical (even, odd, even), so the entire Rule 90 parity triangle agrees, even including the appended half-gap. The start residues coincide modulo 210; the prime immediately before the last two primes, the last historical prime, and the appended prime are also identically marked modulo 210. The intervening **named** second prime's residue is not held fixed. Trial division through each interval verifies consecutiveness.

The folds are 4 → 4 → 3 → 1 and 4 → 4 → 1 → 3. At either *fixed* anchor there is a simple prime-history veto for the rival tape in this same sign chamber: exchanging the interior prime at the lower anchor requires 2587=13·199, while the reverse transfer at the upper anchor requires 23171=17·1363. Thus same coarse wheel phase and same historical comparison signs do not suffice without the actual anchor or the interior lift. This does not claim no non-arithmetic certificate exists: the append comparison against the last driver already distinguishes this pair.

These are windows starting far above prime 2. Neither is a counterexample to Gilbreath's conjecture, and no extrapolation to the prime-2 wall is made.
