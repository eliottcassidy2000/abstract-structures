# Four hidden traces at Paley(599), and a nonprime base field

The [four-face census](https://github.com/eliottcassidy2000/abstract-structures/blob/06466a99322965d3fb97a8d432194d243ab6cc43/abstract-concepts/elliptic-paley-three-way-face-alias-independent-frobenius.md) gives **599** as the first prime congruent to three modulo four at which one labeled face signature has four quartic traces. In the replay there, replace the upper endpoint with 599 and inspect the first p for which census(p).span is at least four.

The four tuples (0,1,2,158), (0,1,6,429), (0,1,68,70), (0,1,68,158) have the same arc signs `++−+−+` and the same cubic traces `(−12,−12,24,0)` in omission order. Their hidden quartic traces are respectively **48, −48, 16, −16**. The Frobenius fields for magnitudes 48 and 16 are Q(√−23) and Q(√−535). These give two independent blocks, each with a sign flip on odd extensions, in the [phase-locking classification](https://github.com/eliottcassidy2000/math/blob/e6f1f1547da257f5a61eecc7503b7fd90d4dbd95/research/euler-paley-frobenius-phase-locked-blocks.md).

A genuinely nonprime base example occurs at **q=243**. Work in F₃[t]/(t⁵−t+1), and encode ∑xᵢtⁱ as ∑xᵢ3ⁱ. The tuples (0,1,230,228) and (0,1,214,215) have equal labeled faces and their quartic traces are **4 and −28**. The discriminants give distinct fields Q(√−239) and Q(√−47). The only smaller nonprime q≡3 mod 4 is 27; using t³−t+1 over F₃, the complete normalized census there has 200 face signatures and no ambiguity. At 243 the signature histogram is 8,128 one-valued and 648 two-valued.

**Congruence question.** Fourier inversion alone forces all traces within a face fiber to agree modulo 16. The census finds agreement modulo **32** for every prime p≡3 mod 4 through 499, and also at 503, 599, 719, 839, 907, 1039, 1511, 1907, 1999 and prime powers 27, 243, 343. For example the entire four-value fiber at 599 contains `−48,−16,16,48`. The extra bit is only an observed congruence, not proved. It asks whether the parity of one four-anchor cell is forced by the face data even when its full count is not.

These are local trace ambiguities; they do not determine global rank.
