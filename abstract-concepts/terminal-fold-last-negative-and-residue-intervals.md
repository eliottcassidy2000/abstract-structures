# Last forced fold and exact residue intervals

**Carrier:** one moving terminal gap, fixed exact preceding difference triangle. The moving data follow a single absolute-value chain.

**Two marks:** a negative fold with output not self-negative modulo H is forced by the situated chart. The *first* forced negative puts a bound on the incoming gap. The *last* forced negative caps the final height by the largest driver in the remaining suffix. These are distinct checks: the output cap can be much smaller than the gap cutoff.

**Exact solver:** split each step-Q progression at the fold pivot, reflect/translate, discard incompatible residues modulo H, and merge neighboring pieces in each output residue mod Q. For Q=H one interval suffices; for Q=2H real holes can survive in a single residue. In general at most Q/H pieces split per step. This is integer feasibility, not primality.

**Finite prime witness:** on the actual prime-2 prefixes through depth 32,768, the mod-8 last-negative bound is 1 or 2 in every bounded case. The only open rays are depths 1 and 3. A separate anchored even tape with all earlier wall heights 1 admits a finite mod-8 alias preserving the top mod 16, showing that the prime-prefix observation is not automatic.

**Next:** on a chart where adjacent wall heights equal 1, count the 2-drivers in the final binary suffix and compare with its arriving half-height. It forces a cap 2 exactly on the bouncing branch. Look for arithmetic control of that branch across actual prime arrivals without using the chart as its own proof.

[Proof and streaming prime replay](https://github.com/eliottcassidy2000/math/blob/9d96e606aaf9c55e39055873448d6d59d4a4027b/research/weil_gilbreath_last_forced_fold_apex_ceiling_and_interval_fibers_20261214.md).
