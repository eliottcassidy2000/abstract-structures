# The two-billion seven-bit census fails before the valuation triangle

The [two-billion uncapped scan](https://github.com/eliottcassidy2000/math/blob/8bc8d6c8c9ad4df1463dd7ca8e3461d0276add69/research/weil-gilbreath-five-six-bit-uncapped-through-two-billion.md) rules out seven preserved bits for pairs of five consecutive prime half-gaps with equal endpoints (first two and last gap), equal total, equal dyadic valuation triangles, and differing positive first drops at depths at least 2. The obstruction already occurs in a smaller read: **exact transfer of 128 in the first middle gap and the lowest two bits of the second middle gap suffice.** There is no need to compare endpoints, totals, or valuation triangles *between the narrowed windows*. One low bit of the second middle gap does not suffice for this particular reduced test.

## Why the candidate list is small

Independently replay the odd segmented sieve with last prime 1,999,999,973 and 98,222,286 odd primes. Its largest half-gap is 146, as also reported in the source. Write a row (a,b,x,y,e). In a true partner pair x must change by a nonzero multiple of 128: otherwise equal total and endpoints make the rows identical. Since each half-gap lies in [1,146], this transfer is exactly 128. Equal total forces the opposite change of 128 in y. Consequently **in each row** max(x,y)≥129, and x+y≥130. Positive first drop at depth at least 2 also forces b≥2a: otherwise |b−a|<a, since b is positive.

The replay's 138 rows with x+y≥130 and a qualifying first drop split 38/93/7 across depths 2/3/4. Only the following 12 also have max(x,y)≥129:
 
|Row|First prime|Sixth prime|Drop depth|Half-gaps|
|---:|---:|---:|---:|---|
|1|436272953|436273319|3|(4,24,141,9,5)|
|2|1391047991|1391048327|2|(6,15,7,135,5)|
|3|1438779779|1438780169|3|(4,17,133,5,36)|
|4|1453168033|1453168477|3|(14,40,146,3,19)|
|5|1496441327|1496441651|4|(6,12,130,12,2)|
|6|1506814403|1506814721|3|(3,10,141,3,2)|
|7|1579306721|1579307069|2|(1,18,15,134,6)|
|8|1649328971|1649329321|3|(1,12,131,25,6)|
|9|1750915277|1750915637|2|(1,9,2,141,27)|
|10|1833266389|1833266711|2|(5,10,2,142,2)|
|11|1948819097|1948819451|2|(1,15,2,145,14)|
|12|1997191193|1997191531|2|(3,19,6,140,1)|

Among these 12, precisely three unordered pairs differ by 128 in x: row 5 against rows 9, 10 and 11. The y changes have magnitudes 129, 130 and 133, respectively. None is 0 mod 4. The middle pair survives a parity-only comparison, and its first drops are different (4 and 2), so the two-low-bit prefix is sharp in this observation order. This does not claim that two arbitrary bit locations are necessary.

For reproducibility the census only needs the following changes to the [source sieve](https://github.com/eliottcassidy2000/math/blob/8bc8d6c8c9ad4df1463dd7ca8e3461d0276add69/research/weil-gilbreath-five-six-bit-uncapped-through-two-billion.md): after computing M=x+y, skip M<130 or b<2a; evaluate the signed-free absolute difference rows until the first strictly smaller wall value, retaining it only if the depth is at least 2 and that value is positive; count these rows per drop depth and emit the row if max(x,y)≥129. No signature hash, valuation function, or cross-window comparisons are used by the sieve. Testing the three possible transfers in the emitted table is then a complete certificate for this prefix.

As a separate interval replay, the record spans at five and six bits contain respectively 213 and 708,269 primes strictly between the two marked windows. Their largest consecutive gaps inside the full supporting intervals are 154 and 234. Neither the seven-bit exclusion nor these bridge counts says anything about occurrences beyond this cap or about the leading Gilbreath wall.

Three archive moves:
* [Nonunit frieze pivots](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/research/frieze-nonunit-pivot-exact-sl2-gauge-orbits.md): first choose which coordinate comparison still carries information; full orbit reconstruction is a different question.
* [Cullen–Woodall square-sum neighbors](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/05-knowledge/results/cullen_woodall_rank_three_20261130/SQUARES.md): a product can forget independent local constraints. Here the second middle gap's two-bit prefix is a separate constraint, not a consequence of the first gap transfer.
* [Binary Golomb and graceful compression](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/01-canon/theorems/THM-2786-binary-golomb-universal-edge-difference-separation-and-graceful-compression-boundary.md): separating every pair costs more than separating admissible rivals. The shortened sieve ledger only tests the three surviving transfer pairs.
