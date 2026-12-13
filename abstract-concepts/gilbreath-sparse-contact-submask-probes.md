# Sparse contact detection versus marked XOR reconstruction

Start with [common expiry and earliest arrival](https://github.com/eliottcassidy2000/abstract-structures/commit/208452b6644e650afd0befd38df4d75c382959bc), the [all-width marked K4 inverse](gilbreath-four-vertex-all-width-contact-inverse.md), and [the batched inverse](gilbreath-batched-contact-read-union.md).

If at most one eligible contact launches anywhere in a cap-two parity-zero block, time-reverse the wall labels so the launch offset u is its first arrival. At width r, the visible offsets v have (u−v)&(r−1)=0. Probe v=u&(r−1) for coverage; across the possible u this gives exactly the in-range submasks of r−1. Launch offsets that are themselves submasks have disjoint supports by the least differing binary place, proving optimality even for adaptive detection. At dyadic width, allowing two contacts restores the full read budget. [Proof and replay](https://github.com/eliottcassidy2000/math/commit/58a36187ba9c6778c7709eb19aeb8bc85af47625).

**What is preserved:** existence of a launch under a global sparsity promise. **What is not preserved:** already-cancelled contacts, the integer cap, or a proof of sparsity for the consecutive-prime array.
