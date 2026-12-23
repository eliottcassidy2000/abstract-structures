# A physical-cap bound uniform in Gilbreath depth

The fixed-height asymptotic price and its optimization do not immediately bound jointly growing width and depth. There is a different bound that does. It uses the [finite-core rigidity result](https://github.com/eliottcassidy2000/math/commit/539d9326917018c02d99abab89abcc26eafb9646) for the shape and the depth-independent core length L−16 from the follow-up, and does not need estimates for primes in progressions with increasing modulus.

Let depth H≥4, final width L≥24, K=H+2, and assume a positive absolute half-gap triangle with sharp physical cap A=qK and all entries multiples of q. Write P(R)=∏_{3≤p≤R, p prime} p. Take R=floor((L−15)/3). The central periodic raw part has at least 3R−1 gaps. Those gaps give R positions in each of the three phase classes, independently of the phase at which the selected subword starts. The step between positions in one phase is 4qK for the high-middle rail or 2q(K+3) for the low-middle rail, in actual prime-label coordinates.

For any odd prime p≤R, if p does not divide the step, just one of these phase classes already sees all p residues. Thus for an admissible example,
```
P(R) | qK              (high-middle)
P(R) | q(K+3)          (low-middle)
A >= K/(K+3) · P(R)    (both; at least 2P(R)/3 since K>=6).
```
The same conclusion holds for an actual consecutive-prime block if every label in its periodic core exceeds R. If arbitrary prime labels are allowed, take R'=floor(R/2). Each progression then has at least 2p positions for p≤R', so it would contain two distinct positive multiples of p. At most one can equal p. Therefore the same divisibility statements hold unconditionally for an actual block with R' in place of R, even if the block starts small.

With the prime number theorem this means L≤(3+o(1)) log A for admissible tapes or prime blocks beyond R, and L≤(6+o(1)) log A for arbitrary starts, uniformly in H. This is weaker than the optimized fixed-depth exponential constant but applies with no upper bound on the growth of H. The use of the *physical* cap qK is important: when K can grow, K itself may supply the prime divisors, so there is no uniform conclusion of this type about q alone.

The factor 3 is not asserted sharp; improving it would require using joint residue coverage by all three phases rather than just one. This bound concerns positive sharp-cap cones, not the Gilbreath left wall.

Archive paths: the [single broken-wrap wheel test](./gilbreath-single-seam-all-wheel-obstruction.md) also separates a scale that absorbs primes from a fixed modular obstruction; [bounded seam pruning](../abstract-concepts/bounded-seam-pruning-weighted-wheel-transfer.md) motivates using only the central periodic core; the [modular Collatz wedge](../abstract-concepts/binary-carry-cylinders-and-wheel-independent-widths.md) supplies the contrasting distinction between physical width and a residue-only period.
