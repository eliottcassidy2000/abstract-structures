# Dyadic stride and shared carry addresses

For B mod-4 Gilbreath apices, the correction banks consist of physical translates of row-specific binary submasks. Striding all starts by 2^h splits the bank into disjoint low-bit classes and multiplies the reduced-depth bank size by 3^h. For two outputs, the exact overlap is a signed-binary Laurent coefficient. Neighboring outputs share the most; the next best gap costs just one extra read. The addresses can be reused on actual prime segments, but nothing here supplies a distribution for their signs.

[Proof and consecutive-prime replay](https://github.com/eliottcassidy2000/math/blob/36475cab44cd11c0de184b8786861f671b634b66/research/weil_gilbreath_mod4_dyadic_stride_and_pair_carry_banks_20261215.md). Compare [coordinate clocks versus arithmetic carries](rule90-conjugate-clocks-and-arithmetic-carries.md).
