# Every live comparison versus a short edge sketch

**Carrier:** a finite positive integer absolute-difference cone with fixed raw mod-4 residues and freely lifted magnitudes.

**Operation:** transport the odd-cell sign marks by Pascal XOR. The cone has one independent high-bit source per odd interior cell. Each source first reaches the left edge at the depth given by its right input endpoint.

**Exact separation:** If the top parity first changes at index f in a width-n cone, then n−f arbitrary linear bits suffice and are necessary to encode its edge colors. But reading individual comparison signs requires every odd interior site, even adaptively. Whole wheel congruences do not restore the lost signs: choose multiples of the odd wheel modulus in prescribed classes modulo 4, then lift the marked tournament.

**What fails:** this surjectivity does not preserve a cap, a frozen prefix of exact magnitudes inside the cone, or consecutive primality. The cap-two maximum-symbol gate constrains the signs, rather than contradicting the query bound. The next prime-side test is to identify dependencies among live signs on paired actual prime-ending strips, rather than attempting to infer all signs from a wheel or a histogram.

[Proof](https://github.com/eliottcassidy2000/math/blob/40fb670899570c3569c8d55a255de74360586c40/research/fermat_gilbreath_mod4_edge_query_vs_sketch_20261214.md).
