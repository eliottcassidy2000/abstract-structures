# Dual Pascal selector for consecutive missing coefficients

A low-bit submask XOR selects one Lucas residue of the Newton degree. For a trailing gap of m degrees, choose a residue outside that interval. With dyadic radix L≥2m, the pure and opposite XOR selectors suffice. For fixed L>m, the exact number of named selectors needed is ceil(L/(L−m)), because every complementary cyclic interval must meet the selector bank. This deals with a single common polynomial across aligned views; independently chosen local polynomial lifts need not admit the same selector argument.

[Proof and prime application](https://github.com/eliottcassidy2000/math/blob/921e074993d7806e27ef64d5d336aabd8eb06001/research/gilbreath-pascal-two-views-strip-all-ragged-defects.md).
