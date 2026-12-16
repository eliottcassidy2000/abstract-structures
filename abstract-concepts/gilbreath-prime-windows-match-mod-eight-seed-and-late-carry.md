# A consecutive-prime counterexample to dropping the mod-eight early carry

The [half-time triangle identity](https://github.com/eliottcassidy2000/abstract-structures/blob/d027f6984b7578d9125f4092cf724ad248c51f71/abstract-concepts/moore57-support90-nine-erased-margins-and-gilbreath-mod-eight.md) cancels the first half of the comparisons modulo four, but leaves one shifted early bit at modulus eight. The existing [bounded-height example](https://github.com/eliottcassidy2000/abstract-structures/blob/309877f5279e5750b03822ffd95cbef9e3e5a332/abstract-concepts/moore57-grid-physical-fault-tariff-typed-cycles-and-gilbreath-stretch.md) uses synthetic integer tapes. That bit is also indispensable on actual consecutive-prime windows at half-depth four, even if the two depth-eight apex values are both supplied as 1.

The consecutive-prime packets are
```
73517,73523,73529,73547,73553,73561,73571,73583,73589,73597
1061143,1061149,1061171,1061189,1061227,1061251,1061261,1061273,1061279,1061287
```
Trial division of every integer in each interval verifies consecutiveness. Their half-gap rows are
```
3, 3, 9, 3, 4,5,6,3,4
3,11, 9,19,12,5,6,3,4.
```
They agree coordinate-by-coordinate modulo eight. Their depth-four rows are (1,0,5,2,2) and (3,2,3,2,4); both depth-eight apices are 1. Thus the statistic x₄(0)+x₄(4)−x₈(0) equals 2 and 6.

For replay let e_t(j)=max(0,x_t(j)−x_t(j+1)) and Δ=E−1 with E the forward shift. The late term is −2 Σ_{t=4}^7 (Δ^(7−t)e_t)(0). Its integer values are 24 and 8 respectively, both zero modulo eight. The seed term ((1+E⁴)Δ⁴−Δ⁸)x₀ has coefficient vector (0,4,−22,52,−68,52,−22,4,0), giving common residue 6. Hence the two early contributions are 4 and 0. This is compatible with both apices being one; it obstructs dropping the early bit in this readout, not Gilbreath's conjecture.

The two windows came from grouping primes' nine-half-gap windows by the complete mod-eight tape and the late value, retaining apex one, then checking the observed triangle within each group. The verified pair is sufficient for the obstruction; no extremality claim is needed.
