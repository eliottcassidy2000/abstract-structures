# Point tests versus infinitesimal tests

**Lookup:** finite readout, input family, marked torsion, fixed divisor, hidden derivative, absolute-shtuka reverse engineering, 27, 127.

**Carrier:** a split Tate family q(X)=p^m exp(pP(X)), with P integral and p odd. Mark the two ends of its Kummer extension. Full pointwise depth-r reads over an unramified chart of residue size Q know P(x) modulo p^r at every integral x; all tame levels are blind to this principal unit.

**Mechanism:** residue-digit enumeration gives a triangular Newton evaluation matrix. Its k-th pivot has valuation W(k)=Σ floor(k/Q^j). Differentiation at the origin instead sees W(k−1). At degree k=Q^s the missing one factor costs s digits. Exact worst loss is floor(log_Q(1+(Q−1)r)), capped by floor(log_Q degree). A Frobenius-stable full digit block gives a sharp polynomial over Z_p itself.

**Recover:** read the Kummer family over dual numbers. The nilpotent coefficient in the p^r-th power map is multiplication by p^r; this directly detects dlog modulo p^r. One extra infinitesimal level detects the normalized dlog modulo p^r. This is an additional observation, not a consequence of pointwise agreement.

**Compare:** the [forgotten Tate line](https://github.com/eliottcassidy2000/math/blob/main/research/tate_forgotten_line_exact_lookahead_depth_20261214.md) is a different missing mark; the [binary Pascal gates](https://github.com/eliottcassidy2000/math/blob/main/research/fermat_collatz_pascal_mixed_gate_seam_27_127_20261214.md) share a warning about projections, not this proof. Use these as separate failure modes, not analogies that imply gluing.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/e97315f47d53e67d081747deb027fd7739cbcf50/research/fermat_absolute_shtuka_tate_point_jet_precision_20261214.md). This is a local compatibility test, not intrinsic arithmetic Kodaira–Spencer or an absolute-shtuka construction.