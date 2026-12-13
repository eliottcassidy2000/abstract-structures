# Residual nilpotence as a trace-precision sidecar

**Domain:** integral weighted matrices over a mixed-characteristic DVR. Compare the t-th traces when the entries change by multiples of π^k, retaining a common residual nilpotence bound A^l=0 mod π.

**Mechanism:** mark one perturbed letter before cyclically rotating each trace word. This gives a t/j multiplicity factor for j perturbations; the gaps between those letters independently gain the valuation of the powers of the residual matrix. Combining them gives the exact lower guarantee in the linked theorem. This is stronger than keeping only the ramification, exponent and input depth.

**Hostile and sharp:** for the 64th trace at 2, k=3 and l=4 give 24 bits instead of the unrestricted 9 bits. A weighted four-cycle whose closing edge changes from 2 to 10 attains 24. A generic matrix with no residual nilpotence is not subject to this improvement. The proof prices local input errors, not determinant recovery from rounded traces, coefficient interpolation, or growth of a global gluing certificate.

[Proof and exact checks](https://github.com/eliottcassidy2000/math/blob/8c4bd530cbba8fa01d55aca636f07a02a050229a/research/weighted_trace_nilpotent_residual_precision_20261213.md)
