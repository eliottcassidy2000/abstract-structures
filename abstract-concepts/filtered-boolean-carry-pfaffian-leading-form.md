# The leading Boolean carry is an alternating-form invariant

In a signed Pascal comparison cone, the integer correction after dividing out four has coefficient c_S divisible by 2^(|S|−1) for each nonempty mark support S. Define the binary alternating form H with H_ij = c_ij/2 + c_i c_j mod 2 for i≠j. In bit k≥1, the degree-2^k component consists exactly of the Pfaffians of the corresponding restrictions of H. One form governs the maximal-degree terms at every precision, including after affine restriction. Linear marks can be paired in an odd number of ways, which is why the carry-adjusted form, not the raw interaction graph, is the invariant.

**Use:** after imposing r independent parity pins, rank can fall by at most 2r. A constant leaf for bit k must have remaining rank <2^k. This complements the [mod-16 parity-query theorem](../cards/marked-ray-escape/gilbreath-mod16-top-bit-quadratic-query-rank.md) and is an example of [preserving the marked form before taking scalar reads](../concepts/ramified-frobenius/README.md).

**Boundary:** the lower-degree terms are not determined by H. In particular the [actual-prime mod-32 cubic alias](https://github.com/eliottcassidy2000/math/blob/ff578f18d692313873499ec4207ed949d472957c/research/gilbreath_mod32_cubic_prime_alias_and_all_orders_20261214.md) can change the bit without changing its maximal-degree component. The unrestricted frozen-sign model is not the physical prime-2 wall. No Chan–Pak selector or shtuka descent is asserted.

[Proof and depth-15 prime-tape replay](https://github.com/eliottcassidy2000/math/blob/a51c29a55fbc35de92a73a2061a9e0bdd40e8ecf/research/gilbreath_higher_signed_wall_bits_pfaffian_carry_rank_20261214.md).
