# Mixed-phase temporal pulse transport

**Carrier:** a finite prime-sign block filtered by Q, where Q divides 1+S^D. Compare its output against an arbitrary phasewise prediction. Each residue column gets its own cumulative-XOR lift of the prediction error.

**What survives:** two wrong shift comparisons on a column can enclose a short pulse. The actual time cost is the shorter alternating total of run lengths. Applying the cofactor transports this correction into at most its support size times the time cost many input sign edits. At the dyadic row D−1 this gives the exact distance to the nearest 2D-periodic sign tape. It complements counting how many phases are mixed, rather than replacing it.

**Scope:** parity and the input Hamming estimate's qualifying bands, not integer-height exclusion. [Proof on main](https://github.com/eliottcassidy2000/math/blob/3d3b0bd685c3241cae7317efe34fb4140edfe471/research/heraclitus_gilbreath_phase_time_antiderivative_hamming_transport_20261214.md).
