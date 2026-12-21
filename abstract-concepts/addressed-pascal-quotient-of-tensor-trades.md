# Addressed Pascal quotient of tensor trades

`gilbreath.addressed-tensor-trade` · **proved, scoped**.

**Carrier:** a rectangular integer board, optionally with a marked selection of one cell per observed diagonal. **Coarse read:** row, column, and sum-diagonal histograms. **Kernel:** an invisible change is `(x−1)(y−1)(x−y)Q(x,y)`.

**Translation to a cellular automaton:** take the addressed first moment (differentiate in the first coordinate, then specialize both to z). Modulo two this gives `z(1+z)^2 Q(z,z)`. Iterated differences apply further Pascal factors before cropping to the observed interval. At depth three, `z(1+z)^5 Q(z,z)` is the exact parity-change register. When the two literal rows are both binary, this is also the exact output difference.

**Obstruction:** even *all* cubic moments added to the three shadows lose the distinction between literal rows 101 and 000 on actual consecutive primes. The switch and its opposite translate cancel in every cubic moment. The same pair of charts is realized at two different slopes.

**Firewall:** linear rank is for unrestricted signed trades, not a saturation theorem for prime windows. The result does not force binarity or the leading 1. Distinguish addressed moments from globally aggregated moments in other Ferrers, seam, and tournament-tiling dictionaries.

[Proof and verified prime windows](https://github.com/eliottcassidy2000/math/blob/0c874c189df383d4d6a4178c159fa11908980d01/research/hardy-gilbreath-balanced-cubic-trade-and-pascal-quotient.md) · [Neményi’s complementary moment and cutoff result](https://github.com/eliottcassidy2000/math/blob/f83653658791fa42f323dcf0e66057592c134efc/research/nemenyi-gilbreath-three-shadows-cubic-dead-prime-trade.md)
