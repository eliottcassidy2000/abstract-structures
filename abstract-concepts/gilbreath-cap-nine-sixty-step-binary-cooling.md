# An extra gap state delays exact integer Rule 90, but only to depth 60

**Carrier:** an actual consecutive-prime interior whose full gaps belong to {2,6,10,14,18}. Normalize gap 2+4v to v. Keep the bit marking 6 and 14, and until cooling keep the integer heights.

**Operation:** prune the backward word tree by hot ancestry. If a normalized apex is at least 2, one of its two immediate subwords is hot. An extend-and-reflect search seeded on all five-gap words therefore loses no hot cone. Apply the CRT missing-residue constraint after each extension; primes through 61 suffice at cutoff 60.

**Exact transfer:** depths 60 and later are the integer values 0 and 4, exactly four times Rule 90. At the first following dyadic depth 64 the value reads just two endpoint bits. There are 528 admissible hot words at 59, but no actual realization is supplied. One or two 18s can sustain heat through at most 23; at depth 37 any admissible hot cone needs at least nine.

**Failure test:** the 2-boundary is not a binary interior. An odd boundary 1 next to 4 makes 3, so a separate constraint is needed even when all later interior values are 0 or 4.

[Proof, exact census, and small-start check](https://github.com/eliottcassidy2000/math/blob/bb2bff3548cfe7366e2e58eddcea933a21022041/research/fermat-gilbreath-cap-nine-exact-binary-cooling-depth-sixty.md). [Without 18, cooling takes four steps](gilbreath-odd-cap-seven-four-step-integer-rule90.md).
