# Above singleton contact weight, exact noisy density holds at every stencil

Combine [Hadamard's cut-graph noise construction](https://github.com/eliottcassidy2000/math/commit/b0be75d66ff2437ebd1ac7fc3818d744fdb78ece) and [Gauss's fixed component partition](https://github.com/eliottcassidy2000/math/blob/ec3df766d4bf5170f6cd9f35b00f2edf4d47b291/research/gauss_gilbreath_all_widths_contact_staircase_via_cluster_partition_20261214.md). Let P be a fixed nonconstant binary polynomial with P(0)=1 and S=wt(P). To recover at most q contacts on a length-n tape with at most s lies and e visible erasures in fixed raw/pair reads, put d=2s+e+1. If 2q>=S and d>=2, the optimal number of reads is

    dn/2 + O_(P,q,d)(1).

The lower bound is exact without the O(1) term: toggling any raw singleton creates between 1 and S contacts even at the truncated end. This is the difference of two q-contact tapes. Thus every raw coordinate must occur in at least d distinguishing responses, and every query tests at most two raw coordinates.

For the upper bound, take a sufficiently large fixed group size h with hS>2q, large enough to admit a simple d-regular d-edge-connected graph. The even-order cyclic construction in Hadamard's proof works: use distinct odd generators and if necessary an antipodal matching on a power-of-two h. Gauss's partition proof extends verbatim from Pascal to any such P: replace the stencil width by deg P; singleton clusters weigh S, every nonempty guard-separated cluster weighs at least two because P cannot divide a monomial, and no parity assumption enters the cluster inequality. It follows that one can partition all but O_(P,q,h)(1) of the raw sites into h-sets so that no nonzero raw tape constant on all sets and zero on the boundary/repair pins has contact weight <=2q. In the cluster proof this version uses possibly larger h than the minimum: hS>2q is the only restriction on singleton clusters, and the inequalities using at most h−1 singleton clusters still apply.

Implement the h-set constraints by the d-edge-connected graph, rather than by a spanning tree. Any nonconstant raw pattern on a group causes at least d changed answers. Monitor the O(1) pinned sites with d repetitions each. An allowed difference that changes fewer than d answers is therefore constant on every group and zero on the pinned sites, which the partition property forbids. The standard distance criterion now gives recovery under s lies and e erasures. This uses fixed queries, and the construction can use the same deterministic conditional expectation as Gauss.

The theorem includes non-Pascal stencils and nonsingleton inverse pulses. It does not treat the region 2q<S or establish prime sparsity. In particular the improvement at high budget comes from wiring the *same* comparison components with larger minimum cuts, not from multiplying the noiseless read budget by d.

## Below singleton weight: noise as a raw multicover

[General low-contact density](https://github.com/eliottcassidy2000/math/commit/bf3fe22f40df323ddd2fb23c2c559d0cf1781fd5) and [Gauss's adaptive recovery replay](https://github.com/eliottcassidy2000/math/commit/c41552aa9111869224b2988705f389b18d398ee0) identify the sharp two-/three-contact coefficients via raw endpoint multiplicity. [Cyclotomic saturation](https://github.com/eliottcassidy2000/math/commit/cd6805b9742d2f1778af9071f5cd1ef5f9eb2d7d) decides exactly which noise thresholds attain the elementary translate-counting bound at two contacts: Fourier limits the period, and a nonnegative integer circulant test gives the precise multiplicities.

## Exact boundary of positive cyclotomic clock splitting

[The converse and binary realization](https://github.com/eliottcassidy2000/math/commit/fe67181134f6d94b97d63bd6eb4fc926496890e9) characterize universal nonnegative integral decomposition by a junction tree. Chordless cycles and missing cliques give positive-cone witnesses with a zero in every facet fiber. A single exponent shift realizes the exact requested common Fourier orders with two binary inverse motifs. For cyclic families this obstructs splitting individual covers, not automatically equality of the numerical semigroup.
