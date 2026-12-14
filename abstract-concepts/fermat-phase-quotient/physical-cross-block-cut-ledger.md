# Physical cross-block cuts with CRT side observers

**Input.** Quotient recovery under a fixed Hamming error budget; each class has multiple literal representatives, and other observers can read side coordinates.

**Method.** For a binary column with u ones and block occupancies w_b, count its total cut and subtract all within-block cuts. Distinct physical columns impose a sorted inventory of possible scores, not repeated use of a best cut. To handle a side observer, choose a section of the compatibility constraint for the witnesses. Here fixing one small-prime phase per residue makes every side cut a lift of a four-bit cut, capping it at 960 instead of 994. Credit the retained side observer separately.

**Verified consequence.** At 100 wrong replies, 373 extra distinct slots are necessary even if both physical banks are available; at 500 the bound is 1,929. These are lower bounds only. The same transfer applies to any finite observer where a CRT-style compatibility section forces coarse side cuts.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/fef96827f3facc4ea75b29e5cb03d854998348b2/research/fermat_phase_physical_cross_block_cut_ceiling.md) · [Representative-only relaxation](https://github.com/eliottcassidy2000/abstract-structures/blob/996352445b37e7f527b6f9fbaa2a0bebfa6b16fc/abstract-concepts/fermat-phase-quotient/nested-cut-staircase.md)
