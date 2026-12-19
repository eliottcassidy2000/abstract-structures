# Adaptive masks: category is not measure

**Stable key:** adaptive-mask-category-versus-measure.

**Carrier:** a countable array of binary sequences, or an arithmetic parity tape carried to that array by an invertible finite-prefix chart. **Mark:** the column index and whether the selector retains it. **Observers:** a fixed finite-query decoder, a fixed selector, or a selector chosen after seeing the array. Keep these quantifiers distinct.

[TT Rigidity](https://github.com/bjoernkjoshanssen/tt-auto/blob/968b04527849fc6e2e3b055f53733b6c06ae7fdb/TT_RIGIDITY.md) uses a comeager set on which every omitted column stays outside the truth-table degree of the masked array. The [measure obstruction and arithmetic transfer](https://github.com/eliottcassidy2000/math/blob/bab85641a4bfa5c6a23e66c3d42dc737e8a1a774/research/weil-tt-rigidity-mask-comeager-null-collatz-gilbreath.md) shows this set is null: almost surely each sufficiently late expanding block supplies an available 1, so one common total OR decoder realizes arbitrary output targets via different selectors. For a predetermined selector omitting i, independence still excludes the omitted column almost surely.

**Exact transfers:** the 2-adic Collatz parity permutation and the Pascal boundary of mod-2 absolute differences carry both category and fair measure; neither preserves an arithmetic assertion about positive integer height or consecutive-prime statistics. This is separate from [the finite CRT clock-fiber analogy](https://github.com/eliottcassidy2000/abstract-structures/blob/0ff620775cd002bc95b15ab50192305a0b4532b5/abstract-concepts/tt-rigidity-and-six-prime-clock-fibers.md).

**Next test:** impose a fixed computable or independent selector in an arithmetic model before trying to turn a recovery relation into descent; test any positive-integer or actual-prime restriction separately.
