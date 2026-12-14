# Integer motif cover surcharge: an effective width-only cutoff

[Proof, finite periods and exact checks](https://github.com/eliottcassidy2000/math/blob/284b58921db09fe3b2a62416fa85f2968fdfe23f/research/ramanujan_gilbreath_integer_multicover_eventual_affine_periodic_density_20261214.md) · [inverse motif sampling](two-contact-inverse-motif-covering-and-pair-repair.md)

**Invariant.** For motif families whose smallest ordinary polynomials have no common unit-circle zero, subtract uniform layers. All residues then optimize over an effectively bounded alphabet, so each additive surcharge is rational and eventually exactly constant. An integer resultant separates the collective inverse denominator from zero on the circle, giving an exp(O(d²)) stabilization cutoff and exp(O(d³)) bound on an optimal period in motif width d.

**Mechanism.** A collective Laurent inverse makes small memory states unavoidable. Replacing the segment between successive small states by a feasible guarded bridge bounds both the time between them and the mark sizes. Compare [independent finite-alphabet proof](https://github.com/eliottcassidy2000/math/commit/0ad47ea953b9de78b3234640d8bd2eeedac5cdb4) via maximal-slack windows. [Exact {0,1,3} charges](https://github.com/eliottcassidy2000/math/commit/da669838b815162d5f82a8d3ccd7761cf9c662ea) have since been determined by a more efficient specialized certificate.

**Boundary.** A common neutral circle mode obstructs the inverse step, not necessarily stabilization; analysis of the quotient and bounded lifts is the next test. Neither motif surcharge nor period says that real prime-gap contacts are sparse.
