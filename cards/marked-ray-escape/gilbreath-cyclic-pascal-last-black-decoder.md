# Cyclic Pascal valuation reads the last black address

For a prospective first Gilbreath failure at depth d, let P be the first power of two larger than its last black depth. If d≥P, the first P half-gap parity bits form a polynomial B with last black address P−1−v_(X+1)(B). Adjacent XOR on the cycle multiplies by 1+X^(-1) in the quotient by (X+1)^P, so its last nonzero row is all ones. This row agrees at the wall with the finite cone because the first P wall reads do not wrap. If the potential failure is odd, the first shift mismatch recovers the depth and periodic completion recovers the terminal parity tape (with the last bit flipped). This observer preserves the exact eligible last-black address and odd terminal parity, not integer heights or the cases d<P.

[Main proof and prime replay](https://github.com/eliottcassidy2000/math/blob/31de92f3ed243d5da285c660720f9e2ae4f82ecf/research/heraclitus_gilbreath_last_black_cyclic_pascal_decoder_20261214.md).
