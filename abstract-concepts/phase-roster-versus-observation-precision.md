# Filling the phase roster does not raise the observation modulus

**Carrier.** A finite collection of ordered integer offset words of the same length, all rooted at offset zero; each word can be translated subject to its own arithmetic legality.

**Precision.** Set D to the gcd of all differences of corresponding offsets between words (D=0 for identical words). A common marked residue word modulo m requires, and ignoring arithmetic legality is equivalent to, m dividing D and the starts sharing a residue modulo m. The zero offset forces the latter, so an independent translation cannot repair a discrepancy at a later mark.

**Phase.** Once m divides D, each legal start has a phase modulo m. The phases that realize the entire collection are the intersection of the words' legal phase sets. Filling that intersection does not enlarge D. A concrete next-modulus test can therefore fail before any primality search.

**Proof case.** The [sharp span-70 ternary Gilbreath trade](https://github.com/eliottcassidy2000/math/blob/f20271e9539210bbfb5984e39474611efd7416c6/research/nemenyi-gilbreath-ternary-trade-all-alignment-phases.md) attains every allowable prime phase modulo 9 with identical lower carries and exact apex. Its D=18 exactly, so alignment at 27 is impossible at this span. This separates [staircase survival](gilbreath-staircase-address-survival.md) from information lost by projecting a marked prime word. It is a finite obstruction, not a result about the anchored prime-2 wall.
