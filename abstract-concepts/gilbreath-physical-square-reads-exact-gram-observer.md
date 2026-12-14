# Exactly what all physical apex squares retain over odd moduli

This gives a general explanation for [the 64-chamber square-read ambiguity](https://github.com/eliottcassidy2000/math/blob/c357663e50f868bc762d53a898986fc86380f094/research/ramanujan_depth_three_maximal_odd_place_bank_and_square_blind_spot.md). For r≥2 top increments x=(x_1,…,x_r), at any odd prime power p^a the complete named physical square transcript is **equivalent** to the following data:
```
all x_i x_j for i<j;
each interior x_i², 1<i<r;
the single endpoint sum x_1²+x_r².
```
There is no missing mixed Gram coordinate. The only diagonal direction the *linear Gram observer* forgets is the difference of endpoint squares. For rank-one inputs the data can determine more, as below. No integer wall behavior is assumed.

## Forward map and decoder

Every physical scalar apex formula has endpoint coefficients ±1, so its square depends only on the displayed data. To reverse, use the [dense backward coefficient walk](https://github.com/eliottcassidy2000/abstract-structures/blob/f3097d6b342c76f614e48ce0b72beb62336cf0ba/abstract-concepts/gilbreath-two-sign-layer-random-test-all-odd-primes.md): before each difference choose signs so consecutive nonzero residues remain unequal. There exists a physical unsigned last-row coefficient vector c with all c_i units at p. Keep this vector and vary the final independent signs. For a pair i,j the four-word Walsh difference (neither flipped minus each singly flipped plus both flipped) is exactly 8 c_i c_j x_i x_j, with a unit coefficient. This recovers every mixed entry, even modulo p^a, and they may now be subtracted from any subsequent square measurement.

For each interior i, take a dense signed parent coefficient row of length r−1. In the last difference its i-th entry is a difference between neighboring parent coefficients, both units. Change only the ratio of their signs (realized by flipping a contiguous suffix of parent signs). All other ratios, and hence all other squared coefficients, are unchanged; the i-th squared coefficient changes by ±4 times the product of the two parent units. After subtracting the known mixed terms the difference gives x_i². Finally subtract the mixed terms and interior squares from any one read to get the endpoint sum. All sign configurations used can be realised as strict physical chambers by the [backward construction](https://github.com/eliottcassidy2000/math/blob/9545ec3ca89cc53037f5ad999dc30e658003a234/research/gilbreath_mod_three_exact_physical_chamber_read_budget_20261214.md).

For each fixed p the same bank works at every power p^a. If the data are treated as unconstrained linear Gram coordinates, a basis of exactly r(r+1)/2−1 genuine square reads can be selected over F_p because the decoder proves full span on the indicated coordinates. Its unit determinant still gives a basis at higher powers. This is the exact linear-observer rank, not a lower bound for arbitrary nonlinear decoding of rank-one inputs.

## Orbits and the squarefree CRT consequence

If any interior coordinate is a unit, its square determines that coordinate up to sign, since one of the two factors of the difference of unit squares is a unit at an odd p. The mixed entries then determine the entire vector up to the same global sign. At a prime field, if all interior entries are zero, the only remaining ambiguity is common sign and exchanging the two endpoints: both (x_1+x_r)² and (x_1−x_r)² are known, and their independent signs give exactly those transformations. At higher prime powers those endpoint forms can be nonunits and can introduce extra lifts. Alternatively, a separately marked value of a unit endpoint determines every other coordinate from its mixed products, without needing a square-root choice.

In particular, for an **odd squarefree modulus** with at least one interior coordinate nonzero at *each* of its prime factors, the entire named square transcript determines the cardinality of the simultaneous signed apex support. Indeed at each factor the only vector ambiguity is a common sign. Across the factors these signs act by multiplication by a single unit of square one in the CRT ring, sending every named apex value to its transformed value by the same permutation. This is a cardinality statement, not reconstruction of the exact residue subset without that mark. It does not apply to the mod-9 ambiguity in the cited fixture or to factors on which the interior vanishes.
