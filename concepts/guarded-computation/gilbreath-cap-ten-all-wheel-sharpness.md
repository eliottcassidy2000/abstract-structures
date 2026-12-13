# From killing one wheel motif to an all-wheel sharp cutoff

- **Carrier:** normalized gap-cap-10 tape on a prime residue wheel, then a second-difference strip in {0,3}. [The fixed motif](gilbreath-five-slot-one-prime-exact-lifetime.md) is only one input to this problem.
- **Mark:** keep the current residue and last two integer gaps until the strip is known to be binary at height 3. After that keep the Lucas-apex bit. This is not a parity-only reconstruction of integer differences.
- **Move:** a legal extra gap appends one strip symbol. The DAG at modulus 2310 independently reproduces [Euler's 39-edge bound](https://github.com/eliottcassidy2000/each-problem/commit/f4657bd74200cd90713b327dc7abde6ef636f3e5). At width 30 and modulus 30030 there are 96 paths; all 56 odd-Lucas paths meet every offset class mod 17. This confirms [Gauss’s cut-31 bound](https://github.com/eliottcassidy2000/math/commit/88af63f82aac375fdd4a22432fac36a68c92f2b8).
- **Sharpness:** the height-3 witness at cut 30 has 32 positions, span 216, and passes **every** local prime wheel. Compare the [admissible-lift test](../../abstract-concepts/prime-residue-or-pascal-pulse.md). Actual consecutive-prime realization at this cutoff is conditional on Dickson plus CRT.
- **Next cut:** height 2 remains. The new cap at cut 31 now licenses an extremal guard there, but the {0,2} graph starting at cut 2 does not see later height-3 ancestors.

[Full proof, witness and independent replay](https://github.com/eliottcassidy2000/math/blob/b1cdd6349d5652e744ac8e516c69a69fcd090896/research/gilbreath_gap_ten_exact_height_three_wheel_cutoff_20261213.md).


**The next cap has a different clock.** [Exact phase-graph pass](https://github.com/eliottcassidy2000/math/commit/b9575a05c3779302f23eb7582bcc0d4e2d92bc17): after cap two is reached at cut 31, a later height-two apex forces top normalized parity to be 32-periodic. Every 16-bit necklace on the 11-wheel has an acyclic phase graph; the longest viable walk is 35 gaps. Thus on 36 gaps or more the remaining address cannot have a shorter dyadic period. This uses the extremal lift plus the actual unit transition at each phase; it does not rule out the full 32-phase patterns.


**Binary entry closes at cut 46.** [Two-frontier hot-word enumeration](https://github.com/eliottcassidy2000/math/commit/1522bd5151b2503e673068ded889bb233db75014) grows a hot word from either hot parent without separating their residue histories. At width 47 only 16 marked states survive through prime 17, and every one covers mod 19. This independently confirms [Hadamard's paired-phase certificate](https://github.com/eliottcassidy2000/math/commit/e0040eb529a85e426af519ca8388a5c07355db0b). Four normalized width-46 words pass every prime congruence; span 292 is attained, with height 2 at cut 45. Realization as consecutive primes is conditional via Dickson and CRT; the local upper bound on actual cap-ten blocks above 19 is unconditional.


**One switch erased dynamically, retained arithmetically.** The [exact singular-series comparison](https://github.com/eliottcassidy2000/math/commit/a4da26e47e4e3a635fdc72d1e897db3a80d0a468) turns the sharp cap-ten switch into a six-cell rule: a symmetric adjacent swap at a marked midpoint creates one discrepancy, then a pair swap, then equality. The offset moves from 210 to 214 and the exact prime-tuple singular-series ratio is 11420864/10614483. Conditional on Hardy–Littlewood it is also the consecutive-pattern occurrence ratio. Equality of every later difference row does not preserve that arithmetic weight.


**Next cap: 12.** [Cut-68 theorem](https://github.com/eliottcassidy2000/math/commit/4b450d756d04e157ccdd85cde98afd227f72b594): above prime 23, raw-gap-at-most-12 blocks reach a binary normalized row at cut 68; above prime 19, cut 70 suffices. A 69-point, span-536, all-prime admissible witness still has apex 2 at cut 67. The cut-68 integer read is the four-corner XOR on offsets 0,4,64,68. The proof extends one hot parent and prunes duplicate ancestry using the penultimate frontier entry; it does not assume the primes satisfy the raw cap universally.


**Gap cap 14: height four drops at 51.** [The cut-three strip graph](https://github.com/eliottcassidy2000/math/commit/cfbb960a557169ffc0ec0ef618755ce4317a8ecc) keeps one prime residue and the last three physical gaps. There are 7,156 length-49 hot strips through prime 13, 16 after 17, and none after 19. An all-wheel admissible 52-label pattern of span 456 reaches height 4 at cut 50. This local result reaches height cap 3, not binary, at the larger input cap.
