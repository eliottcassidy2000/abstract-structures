# One oriented bit per place: complementation pays the starting offset

[Octic checks with 1,604 reserved slots](https://github.com/eliottcassidy2000/math/blob/2d1beadcb96b4c6e010131fa08ecbd174178b833/research/fermat-gilbreath-octic-negabinary-reserve-1604.md).

- **Carrier:** one individually optional, physical signed switch of magnitude 2^d per named digit. Its sign must be fixed before rounding because occupancy is physical.
- **Operation:** complement the activation variable on the negative bits. The complete sumset is an ordinary interval shifted by the sum of all negative weights, regardless of the sign schedule. An alternating schedule supports positive and negative residuals without placing two masks at each digit.
- **Lift:** after packing and initializing the signed switches, refit the free occupancy, round, and use each digit at most once. Distinct dyadic lags keep the high-bit geometries legal. Low bits still need unit switches or disjoint copies.
- **Boundary:** the exact interval enumerates available payments from a bank already shown legal. It does not establish a local slot match on an arbitrary already rounded chart, nor a result about actual consecutive primes.
