# Programmable Rule 90 rail with a fixed unit half-gap

**Carrier:** [Half-lattice parity write](https://github.com/eliottcassidy2000/abstract-structures/commit/cb7d6a1e4b73db036923cfc3d5a936e79e538fa7) on alternating positive half-gaps 1,1+B. **Move:** the interleaved midpoint writes zero; a higher half-lattice point writes one. **Kept mark:** cumulative source-label residue, not just the parity read.

With the original high point 1+3B/2, modulo 3 only the all-zero program can pass, and only when B=1 mod 3. For a general fixed high point 1+B/2+kB, all words pass an odd squarefree wheel Q exactly when B=-2 mod Q and k=0 mod Q. The two homogeneous programs force both requirements by their four-gap advances. With those marks both symbols have the same wheel residue and every program starts in one common safe phase. The first half-gap remains 1.

The minimal fixed codebook has B=2Q-2,k=Q, not an optimum over more general adaptive choices of the opposite rail. This shares the fixed-gap/variable-wheel separation of the [cubic Pascal repair](https://github.com/eliottcassidy2000/abstract-structures/commit/c900c59111914c157ffc4ce2efdb0906f0f8854a), although there the carrier is a polynomial rather than an interleaved write. After the write the compressed rail is Rule 90, not Rule 30; admissible offsets do not establish consecutive-prime realization.

[Proof and 12,228 checks](https://github.com/eliottcassidy2000/math/blob/409ed7855aa864e96312ee0caf1de869f2e539b3/research/gilbreath_half_lattice_rule90_unit_gap_wheel_repair_20261214.md).
