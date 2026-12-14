# Make every proper marked read invisible with a binary carry

**Exact move:** force a path through alternating pure segments of length 2^r−1. Omitting any join merges opposing segments. Every such mixed bridge pays exactly r binary carries, erasing all lower marks at the target precision. The complete chain still has unit weight. Start here when a count of single-site or pair effects looks sufficient: find the missing mixed path and check the valuation of a bridge created by contracting a join.

**Decoder distinction:** modulo 32, after forcing singleton reads and removing triples already covered by a contributing pair, the remaining frozen interaction triples have sender, relay, and receiver in three disjoint classes. The raw sign certificate is a hitting set; the isolated r-way example needs r adaptive XOR probes by the affine fiber at all ones.

**Arithmetic control:** two actual prime cones share the lower-order totals, not the individual monomials, and give 30 versus 14 modulo 32 on a single named source. This does not realize the entire frozen cube using prime gaps, and does not touch the prime-2 wall.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/a34a1668c24d28922c7c6b9c5e57c1434d29577c/research/gilbreath_mod32_third_order_carry_and_all_order_pascal_gadgets_20261214.md).
