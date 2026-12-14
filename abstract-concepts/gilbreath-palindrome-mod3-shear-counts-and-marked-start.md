# Palindromic prime-wheel counts change when the start is marked

[Exact counts and proof](https://github.com/eliottcassidy2000/math/blob/2f90e7a476757fc2c9fa1c8f82006d4791faf91d/research/gilbreath_palindrome_mod3_shear_exact_counts_20261214.md) · [Even symmetry obstruction](https://github.com/eliottcassidy2000/math/commit/a69ec87e1a1db1e5ab21647d1998272dbf4a6fe3) · [Marked-start wheel](https://github.com/eliottcassidy2000/abstract-structures/commit/4da5f263a669ca80106e3d5aee7778cf51833b35).

Represent the paired offsets by the left centered coordinates. A zero-slope position must already miss the center; each other nonzero condition removes exactly one shear. This gives the exact 0/1/2-repair distribution for odd palindromes and the exact overlap of two fixed shear windows. Even palindromes need constant residues to admit a free start, with precisely one shear per repairable word.

Marking the actual prime 3 instead demands the start be the only offset in its residue class. Reflection then puts all interior offsets in the third class: the gap pattern must be (a,0,…,0,a) modulo 3, a nonzero. The first two actual half-gaps are both 1, so an actual initial prime-3 packet cannot be palindromic once it has three gaps. This excludes a symmetry mechanism, not near symmetry or general Gilbreath behavior.
