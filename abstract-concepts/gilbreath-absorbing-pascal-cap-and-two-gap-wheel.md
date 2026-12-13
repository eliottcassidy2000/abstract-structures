# Absorbing Pascal maximum and a two-gap prime wheel

Use the [middle-seam threshold map](gilbreath-lucas-middle-seam-threshold-rank.md), [Rule 90 decimation](rule90-two-cell-inverse-and-decimation-staircase.md), and [marked simplex lifts](marked-simplex-rows-ternary-budget-and-fifteen-clock.md) as adjacent operations, not as proofs that primes stay binary.

**What to retain:** total parity on named Lucas sites, plus one absorbing flag that a non-extreme height occurred anywhere in the cone. The maximum endpoint event requires both. Parity alone cannot provide the flag. Reverse with a sibling cone, retaining distance to the extreme-height lattice at the exposed endpoint. Compare [Parmenides's sparse certificates](https://github.com/eliottcassidy2000/abstract-structures/blob/c07aba6acb119187ea2d345705f8baf88128d978/abstract-concepts/pascal-sparse-positive-depth-certificates.md).

**Arithmetic transfer:** if normalized gaps are in {0,d}, the actual gap choices are 2 and 2(d+1). Modulo 3 the two nonzero states either force strict alternation, allow one switch between two constant rails, or kill a second step outright. The next modulus limits their full unrolled walks. Compare [Weil's exact two-or-four gap case](https://github.com/eliottcassidy2000/math/blob/668e039b4a9e962c777ec057658b9d4436c9164c/research/four-zero-diagonal-rank-and-curried-first-arrival.md).

**Usable consequence:** on a prime-gap row capped by H, a width O(log H) and prime-size cutoff exclude height H at the later apex. At depth one, use the residue of the parent values, not just the top alphabet. Both parent raw gaps may be multiples of 3, in which case this wheel does not apply. Higher-depth arithmetic is open. The curried fold is piecewise Möbius, not one meromorphic map on the sphere.

[Proof, controls, and 222,725 replay cases](https://github.com/eliottcassidy2000/math/blob/0c970d77f5d4afa5a2bda0e004c170a2c0baeaa3/research/gauss_gilbreath_maximum_cap_and_two_prime_gap_automaton_20261213.md).
