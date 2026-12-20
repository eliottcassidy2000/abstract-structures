# A one-transfer ambiguity realized by two actual consecutive-prime windows

[Parmenides's driver edit-radius](https://github.com/eliottcassidy2000/abstract-structures/blob/86e8b89188974c51e0286941a6697042ec7536ac/concepts/local-update-global-read/gilbreath-fixed-sum-parity-hole-edit-radius.md) supplied an edited board whose first driver became zero. The following pair keeps even the first *raw* half-gap fixed, and each side really occurs in consecutive primes.

| actual consecutive primes | historical half-gaps | right-edge driver | next half-gap | final fold |
| --- | --- | --- | --- | --- |
| 2579,2591,2593,2609,2617 | 6,1,8 | 8,7,2 | 4 | 1 |
| 23159,23167,23173,23189,23197 | 4,3,8 | 8,5,4 | 4 | 3 |

The driver transfer moves exactly two units from the middle coordinate to the last. It preserves all driver parities, the driver sum 17, the aperture endpoint 18, the raw last half-gap 8 and historical gap cap 8. The two original absolute-difference triangles also have the same named sign word (-,+,+) before the append: both right minus left row-0 comparisons have signs (-,+), and the two resulting values are increasing. Raw half-gap parity is identical (even, odd, even), so the entire Rule 90 parity triangle agrees, even including the appended half-gap. The start residues coincide modulo 210; the prime immediately before the last two primes, the last historical prime, and the appended prime are also identically marked modulo 210. The intervening **named** second prime's residue is not held fixed. Trial division through each interval verifies consecutiveness.

The folds are 4 → 4 → 3 → 1 and 4 → 4 → 1 → 3. At either *fixed* anchor there is a simple prime-history veto for the rival tape in this same sign chamber: exchanging the interior prime at the lower anchor requires 2587=13·199, while the reverse transfer at the upper anchor requires 23171=17·1363. Thus same coarse wheel phase and same historical comparison signs do not suffice without the actual anchor or the interior lift. This does not claim no non-arithmetic certificate exists: the append comparison against the last driver already distinguishes this pair.

These are windows starting far above prime 2. Neither is a counterexample to Gilbreath's conjecture, and no extrapolation to the prime-2 wall is made.

## The signs can match even across the append

The initial pair changes a sign during the append. This is not necessary. Two independently replayed strengthening pairs are:

| transfer quantum | actual consecutive primes | driver | append half-gap | fold |
| --- | --- | --- | --- | --- |
| 2 | 312841,312857,312863,312887,312899 | 12,9,4 | 6 | 1 |
| 2 | 752581,752593,752603,752627,752639 | 12,7,6 | 6 | 5 |
| 6 | 555491,555521,555523,555557,555589 | 17,16,2 | 16 | 13 |
| 6 | 2933531,2933549,2933563,2933597,2933629 | 17,10,8 | 16 | 1 |

Within each pair the comparison word for the historical triangle is (-,+,+), and the append comparison words (current height minus driver) are respectively (-,-,-) and (-,-,+). All comparisons are strict and the sign words together cover every comparison of the enlarged triangle. The folds are 6→6→3→1 versus 6→6→1→5 in the first pair, and 16→1→15→13 versus 16→1→9→1 in the second. Each pair has a common raw historical cap, common start mod 210, and matching driver sums, parities and last raw gap. In the quantum-six pair the raw gaps as well as the driver entries and every prime position are respectively congruent modulo 6, 6 and 12. So even the entire signed fold chamber together with that congruence register does not determine whether the local fold is 1.

The mechanism is affine within the chamber. If the old half-gaps are a>b>0 with third c>a, then d=(c,c-b,c-a). Replace (a,b) by (a-k,b+k), retaining a-k>b+k. The two interior drivers move by -k,+k. When the append signs are (-,-,+), the final value is d1-d0+x-d2, indexing d from zero, and so falls by 2k while staying in the same sign chamber when positive on both sides. For (-,-,-) it rises by 2k. The chamber therefore controls the calculation's signs, not the height budget.

## Every fixed wheel can be matched in the same strict sign chamber

[Hadamard's zero/four construction](https://github.com/eliottcassidy2000/math/blob/f93c39f5970f5a122187131fa42564e29d4c1922/research/hadamard-gilbreath-one-transfer-beats-every-fixed-wheel.md) matches a prescribed wheel at the pattern level. The signed pair above scales to match that wheel **and every comparison sign**, with fold 1 on one tape and an arbitrarily large odd fold on the other.

For any fixed modulus M take K a positive multiple of 30M. Use historical half-gaps (15K,K,17K) and (9K,7K,17K), and append half-gap 15K+1 to both. Drivers are (17K,16K,2K) and (17K,10K,8K), with aperture 35K+1, historical cap and raw last gap 17K, and the same historical signs (-,+,+). The appending folds are

    15K+1 → 2K−1 → 14K+1 → 12K+1,
    15K+1 → 2K−1 → 8K+1  → 1.

All append signs are (-,-,+) in both. The offset sets are {0,30K,32K,66K,96K+2} and {0,18K,32K,66K,96K+2}. Only the second site moves, by 12K, so all marked slots coincide modulo M. In the union of six offsets, primes 2,3,5 see at most the two classes 0 and 2 (one class mod 2); primes ≥7 cannot be covered by six offsets. Hence the two patterns are jointly admissible, and a common nonvanishing starting class exists modulo M unconditionally.

Under the prime-tuples conjecture for admissible linear forms, each pattern separately occurs as a consecutive prime block arbitrarily far out in that class. Use Hadamard's CRT interloper blockers: assign a distinct fresh prime larger than the full span to each unwanted integer offset, make that slot divisible by this prime, and apply prime-tuples to the five surviving slots on the resulting progression. No named slot is forced composite because distinct offsets differ by less than each blocker prime. The anchors need not agree, and this does not preserve a fixed absolute gap cap as K increases. It is a conditional obstruction to any proof from a fixed finite coordinatewise wheel plus the strict comparison signs and the matching coarse gap summaries, not a counterexample on the actual prime-2 wall.
