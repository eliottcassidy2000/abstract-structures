# Periodic half-gap matchers: sharp single-flip stability dichotomy

This extends [Fermat's arbitrary periodic wheel reset](https://github.com/eliottcassidy2000/math/blob/540b824f76fd313cf12a3cb968ec576563327db6/research/gilbreath-every-periodic-parity-tape-has-a-wheel-reset.md) from residue-level faults to half-gap-level faults. These are different: flipping one half-gap bit complements every subsequent bit of its integrated residue tape.

Let w be a primitive binary target word of period m and let greedy matching read the periodic target as a subsequence of the input. Measure output by the number of target symbols consumed, starting from a fixed phase. The worst discrepancy between all finite input pairs differing in only one half-gap bit is finite **if and only if** cyclic rotation by m/2 complements w (with m even). In that case it is exactly m/2. For t half-gap flips the bound is tm/2. These concern matcher output on finite tapes, not the existence or distribution of prime strips.

## Proof

Use lifted states in Z. The single-letter map advances the state by one on a match and otherwise fixes it. It is nondecreasing and commutes with translation by m, as does its composition F_u over any suffix u. Thus for 0≤h≤m,
`0 ≤ F_u(z+h)−F_u(z) ≤ m`.
For comparison, one direct residue substitution, insertion or deletion can shift the state by at most one at the edit, so costs at most a full period m at the end.

If translating by h complements w, then translating by 2h preserves it. Primitivity forces h=m/2 for the unique 0<h<m. Complementing the suffix u conjugates its state map: `F_complement(u)(z) = F_u(z+h)−h`. The prefixes before a half-gap flip agree. The inequality above therefore proves the bound h for that single flip and the triangle inequality proves the t-flip bound. For sharpness take u to be any reset word from Fermat's lemma. Its two reads from z and z+h agree modulo m, so their lift difference is zero or m; the discrepancy is h. Any prescribed suffix and its complement can be paired by changing just the half-gap bit at the start of the suffix (one can prepend one common residue to define that bit).

Conversely suppose no cyclic shift complements w. Choose u to be K copies of w, started at the target's phase after a common prefix. The uncorrupted suffix advances on all Km sites. The complemented suffix cannot advance at every site in even one of its m-symbol blocks: that would exhibit a cyclic shift complementing the target. It therefore loses at least K matches, for arbitrary K.

## Structural dictionary

- [Self-converse tournaments](https://github.com/eliottcassidy2000/math/blob/dab347d8c99b02aaeb8ad229b0b0a1906f593672/session209/numeric-14-15-27/PROOF.md): the common operation is reversal being realized by an internal permutation; here it is a unique half-turn of the cyclic phase space.
- [Collatz carry friezes](https://github.com/eliottcassidy2000/math/blob/f0b6e24d1f82a38b04b1bf2391e37aaa1e1e1a79/01-canon/theorems/THM-4604-collatz-words-are-the-reducible-locus-carries-are-the-extension-cocycle-and-traces-only-hear-the-tuning.md): integrating a local edit turns it into a persistent register translation. The proof needs the lift, not just phase modulo m.
- [Projective relative offsets](https://github.com/eliottcassidy2000/math/blob/951ab76fe5eed14bfda99da0098fd5c79d4ad7c1/research/projective-relative-offset-robust-short-path-audit.md): whether an offset is already a legal gauge action decides whether it costs another observation. This is an analogy about the two separate models.

For alternating half-gap bits the integrated residue target is a rotation of 0011. One half-gap flip can cost up to two matched residue symbols but no more, regardless of the remaining tape length. Fermat's finite-block construction can install the sharp examples as wheel segments (each tape separately, on a common sufficiently deep wheel, not necessarily at the same site).
