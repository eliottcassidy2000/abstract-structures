# Omit a checkpoint without treating an unknown seed digit as a winding digit

**Input:** two affine hops with prescribed low periods and total clock. The unknown move is the placement of full periods between the two gaps.

**Read:** the terminal carry is an exponential in the placement index. Its valuation difference is E plus the valuation of the index difference. Meanwhile the free input begins at precision S+2. A terminal read of depth B can therefore recover exactly max(0,min(B,S+2)−E) winding digits. [Proof](https://github.com/eliottcassidy2000/math/blob/2b167fdb8c7fd7f22dee551d357ad09c84cf87b2/research/collatz-missing-odd-boundary-winding-tariff.md).

**Transfer:** count only live precision layers. A related certified Collatz atom dynamic program uses one old precision less for each affine hop, and the one-source-per-exponent rule gives a coordinatewise certificate on truncation. [Replay](https://github.com/eliottcassidy2000/math/blob/30d3bc9e2c0382920016b39c94aa1f7b43702cde/research/collatz-ternary-atom-certified-fifteen-digit-bound.md). Neither calculation forces a real orbit to stay in a marked class.
