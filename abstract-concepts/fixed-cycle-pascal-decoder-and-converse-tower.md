# Fixed-cycle Pascal decoder and converse tower

**Carrier:** odd self-converse tournaments with exactly one mirror-fixed Hamilton path. [Noether's nested-pair theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/62f945343a22488176b04339be05913d353c56b8/abstract-concepts/chan-pak-one-fixed-middle-classification-and-prime-obstruction.md) identifies each mark as one internal arc reversal.

**Observation map:** the unique fixed Hamilton path forgets every bit. One fixed odd cycle is specified by its reversed outermost pair and any subset of the interior pairs. Thus the histogram by cycle length is the integer Pascal transform B(1+x) of the inside-out switch polynomial B(x); evaluation at 1 yields B(2), a complete isomorphism invariant. In characteristic two the translation is involutive and its matrix is the singleton Rule 90 Pascal stencil. This is a static coding identity, not a Rule 30 or Gilbreath theorem.

**Tower read:** the low bit detects the inner cyclic triangle. With ordinary automorphisms the types are 1 or C3 → C2 → 1. With converse retained they are C2 → 1 or complete S3 (ignore the formal flag on the singleton). The high bit detects strong connectivity. Exactly 2^m unmarked types occur at order 2m+1.

**Loss test:** the common folded Hamilton path is identical across the entire class, but an inner switch can change the ordinary and signed tower. The low-bit read does not certify how a general automorphism tower behaves, much less a Collatz equivalence.

[Proof and exact cycle replay](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-one-fixed-path-cycle-pascal-decoder-and-symmetry-tower.md).
