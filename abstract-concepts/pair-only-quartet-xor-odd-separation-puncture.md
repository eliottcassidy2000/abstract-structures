# Odd separation in the five-name pair-only quartet register

The [even budget](https://github.com/eliottcassidy2000/abstract-structures/blob/e2d343738a10d223e5da7324c7d0d89c186937db/abstract-concepts/witt-five-name-pair-only-quartet-xor-exact-width.md) keeps all ten pair distances but hides the XOR weight of a fixed four of the five named binary words. For a gap of 4j at odd separation d, the exact cost is 4j if d≤2j; otherwise it is exactly one column less than the even budget at d+1.

The upper bound punctures one common column of a sharp even witness. For the converse, same-parity pairs must clear d+1: the quartet has at least two, and the full five-name set at least four. These two parity taxes survive the projection and yield the sharp lower bound. Forgetting the fifth word exposes the one-character trade; putting it back constrains the trade without ever reading the missing character.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/7a360807076335e0f064b00480e8a1b3d191b982/research/split-witt-five-name-pair-only-xor-width.md). Distinguish this pair-only register from the all-proper-subset-XOR register: their kernels and first possible hidden gaps differ.
