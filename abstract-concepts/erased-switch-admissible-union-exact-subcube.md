# Admissible unions of surviving settings are subcubes

Individual admissibility differs from a common missing class at each
prime. In a midpoint bank each movable label is controlled by one bit,
possibly with several labels tied to it. At a fixed prime, omitting a
specific residue pins each bit that could send a label there. Thus one
omission is a subcube. If the union of surviving settings is admissible,
choose a residue omitted by the whole union at each prime. The
intersection of those subcubes is exactly the surviving set, no matter
how many primes or copies were used.

Conversely, the [single-prime compiler](erased-switch-tied-copies-single-prime-weights.md)
can reserve one common vacancy for any requested subcube, then add
arbitrary rational weight variation on it. With no common-union
requirement it can realize arbitrary zeros at that same prime.
This concerns the offset family, not occurrence as consecutive primes.

[Proof and constructions](https://github.com/eliottcassidy2000/math/commit/1c59a11246fee29fd337f6250df0cce25f0e72d0).
