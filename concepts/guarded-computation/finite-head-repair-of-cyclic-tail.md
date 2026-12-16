# Finite head repair of a cyclic tail

**Carrier.** A prime residue cycle, a long consecutive orbit with invertible step t, and a fixed marked head whose entries are affine functions of t.

**Move.** Find the holes in the orbit first. A hole at index j can be filled by head entry h only if (j−h)t equals the corresponding constant difference. When each hole index belongs to a fixed finite window, the hole tests are intersections of finite rational slope lists. Include primes dividing a denominator or a nonzero cross-difference as explicit bad-reduction cases. If an equation is identically zero, that head entry fills the hole at every slope and must be handled separately.

**Transfer.** Outside the finite bad-prime set, all intersections are simply the reductions of the characteristic-zero intersections. Excluding both a slope and its doubled slope is another finite cross-difference test. This reduces a growing modular coverage problem to a small calculation on named holes.

**Verified example.** The [Gilbreath constant tail](https://github.com/eliottcassidy2000/math/blob/290481a678bba6622e05055c747b7cb20fe7ccd0/research/gilbreath-constant-tail-all-length-primorial-shift-law.md) has six head marks and at most six fringe holes. Only the one- and two-hole cases survive generically, so a single prime distinguishes the primorial from its double. [Longer exact replay](https://github.com/eliottcassidy2000/math/blob/e6f4efe501ea812a3924455c4b1929d02daf38dc/research/gilbreath-constant-tail-primorial-frontier.md) reaches 100,000 marks. This is an endpoint-coverage theorem, not an existence proof for prime packets.

**Neighbor.** The [located-erasure entry](https://github.com/eliottcassidy2000/abstract-structures/blob/cf58f716eded85fb3047b8cff60207e8f1581cb8/concepts/guarded-computation/located-erasure-and-adaptive-batch-opening.md) also keeps names rather than counts. Its geometry is Hamming separation, not affine congruence.
