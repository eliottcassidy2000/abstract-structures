# Why the mod-19 clock is needed at the gap-10 cut-46 threshold

The [binary-by-46 theorem](https://github.com/eliottcassidy2000/math/commit/e0040eb529a85e426af519ca8388a5c07355db0b) uses the primorial wheel through 19. Its [depth-45 witness](https://github.com/eliottcassidy2000/math/commit/200f94c9956a54e985da71b514c64f5d60b6debc) asks whether the time can decrease. A distinct question is whether the cutoff 46 itself can already be certified by a smaller consecutive-prime wheel.

**No, within that wheel hierarchy.** The through-17 wheel has 1,270,166 named parity-qualified depth-46 tapes and **16** with literal apex 2. None of the latter has an allowed translation modulo 19. On the through-19 wheel there are 182,812 parity-qualified tapes and no literal apex 2. Thus 19 is necessary and sufficient among initial-prime wheels to obtain this cut-46 binary assertion. This is a minimum for this hierarchy, not a proof that no specialized mixed wheel omitting 19 could work for other bounds.

**Independent enumeration.** Cut 31 is already capped at 2 on the 17-wheel ([previous height-3 cutoff](https://github.com/eliottcassidy2000/math/commit/88af63f82aac375fdd4a22432fac36a68c92f2b8)). A height-two apex at cut 46 implies all 16 ancestor sites at cut 31 are even. On the top prime labels this enforces a 32-spaced equality of residues mod 4. Fix the label at position 32 and grow the first 15 steps of two walks simultaneously, allowing only equal step parities. Their partial starting labels are taken from all unit positions in the cap-10 wheel run. Fill the remaining 17 steps of the first walk to reach the fixed label exactly. Each complete walk is a 47-gap tape with all labels unit and has a unique such split. Evaluate true integer differences for every surviving tape. Checking omitted residues modulo 19 depends only on offsets, so it is independent of the mod-17-wheel start.

**Concrete through-17 obstruction.** Start at 169817; its half-gap word (raw gaps are twice the listed numbers) is
```
3, 4, 3, 3, 3, 2, 3, 4, 5, 1, 5, 1, 5, 3, 3, 4, 3, 3, 5, 4, 3, 3, 3, 2, 3, 4, 3, 2, 3, 4, 5, 4, 5, 4, 5, 1, 5, 4, 3, 2, 1, 5, 1, 5, 1, 5, 3
```
It has 48 labels, all units mod 510510, raw gaps at most 10, and the literal normalized array has height 2 at cut 46. Its offsets hit every residue mod 19. This is a residue-model obstruction, not an actual consecutive-prime lower witness.
