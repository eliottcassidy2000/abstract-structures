# A closed staircase retires by phase XOR, not by wall supply

- **Carrier:** cap-three absolute differences on an N-site circle. Single-scale means {0,h}, not necessarily {0,1}. Shift S and P=2^v₂(N) retain only the even-parity words in each phase modulo P after P cuts.
- **Travel versus height:** a single interior symbol (1 or 2) prevents any full-circuit cone from reaching 3. Once 3 is gone, a height-2 apex requires an all-even support. In any nonzero surviving phase the odd sites are spaced by at least P in both directions, leaving at most N−P−1 consecutive evens.
- **Exact outer boundary:** dyadic N has sharp deadline N−1; otherwise the deadline is at most 2N−P−2, achieved for N=2^k+1. Equality forces one interior seed, a pair of odd sites separated by P at cut N−1, and one Lucas XOR in the complementary interval. To test equality at a fixed nondyadic size, solve the parity system on the N pair masks, at most N·2^P candidates up to rotation.
- **Reuse:** [curried zero-defect horizons](curried-pascal-zero-defect-horizon.md) keep input addresses until the stopping cut; [Fibonacci inverse fibers](gilbreath-cap-three-fibonacci-inverse-and-collision-ledger.md) quantify one-cut forgetting at known parity; [dyadic cooling wall](dyadic-pascal-wall-exact-driver-weights.md) prices a different problem with a prescribed boundary. Closure certifies neither a real prime wall nor a binary-scale limit.

[Proof and exhaustive replay](https://github.com/eliottcassidy2000/math/blob/bd9fbd269dda4c775c0bd8fe76e1a2f43a6e69bc/research/gilbreath-cap-three-cyclic-ducci-sharp-retirement.md).
