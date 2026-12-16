# Keep the actual integral frame in a prefix-jet comparison

**Lookup aliases:** geometric prefix, Hasse jet, Vandermonde, marked Smith loss, first Frobenius break, cyclotomic denominator.

Start in [Marked lattice](../concepts/marked-integral-lattice/README.md) and [One height](../concepts/shared-height/README.md). Rationally invertible changes preserve contact order; only integral units preserve every digit loss. A determinant preserves their sum and nothing further.

| Carrier | Retain | Failure witness |
|---|---|---|
| Equal-valued geometric prefixes with arbitrary marked indices | Individual Smith exponents, not the determinant valuation | At p=3 two four-index sets have valuation 3 but profiles (0,0,3) and (0,1,2). |
| Arithmetic progression of indices at a good place | Formal multiplicative-group substitution, split by degree mod p−1 after integral conjugacy | The profile through depth six at p=3 with spacing valuation one is (0,0,3,4,6,8), not the naive (1,2,3,4,5,6). |
| Ramified cyclotomic multiplier | Keep the geometric denominator in the same raw coordinate | Below p it changes one Smith direction. At depth p an inverse corner can tie the nearest diagonal term, and cancellation at order p distinguishes it from higher p-power order. |

[Normalized and shallow ramified profiles](https://github.com/eliottcassidy2000/math/blob/c85482623da1212af51143242ea85565e0f27479/research/fermat-mordell-prefix-smith-higher-cyclotomic-blocks.md) · [First raw Frobenius break](https://github.com/eliottcassidy2000/math/blob/cdb9fce7717fdc62a378dcd94e337a714fabdb15/research/fermat-mordell-raw-ramified-first-frobenius-break.md).

**Transfer check:** In an arithmetic gluing problem where a local denominator was removed, restore it on the same finite marked matrix before comparing distinct places. In a Collatz strip test, keep the raw baseline as well as its XOR change for the same reason: its removal may preserve one invariant while erasing the data the decoder actually needs. This is a method comparison, not an equivalence of lattices, and not a new global Mordell estimate.
