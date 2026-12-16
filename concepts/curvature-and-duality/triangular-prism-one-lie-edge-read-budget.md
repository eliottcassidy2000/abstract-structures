# The three-label endpoint: triangular prism

This is the n=3 companion to the [paired-pentagon exact reading budget](https://github.com/eliottcassidy2000/abstract-structures/blob/deff99fd3cae69c09f61dea39972062c625a5fe6/concepts/curvature-and-duality/paired-pentagon-interval-break-exact-read-budget.md). The paired triangle is an actual prism, not a cubic Moore graph. Of G prisms, at most one has a nonconstant marking; the ends of a spoke agree, and an edge read is an endpoint XOR. No edge reread; at most one report is false. Empty versus broken costs 5G fixed and 3G+1 adaptive.

Every nonconstant phase configuration is a singleton up to global complement. A fixed bank needs three incident measurements at every phase in each prism; its total in that prism is at least ceil(9/2)=5. Both rails have the same unordered phase pairs but their edges are physically distinct. The outer triangle and any two inner edges cover the requirement.

Query all 3G outer edges first. If there is one positive, the lie has been spent, and the inner copy of the positive edge reports 1 exactly on the broken input. Zero positives means clean and two or more means broken. On any adaptive decision tree, the all-zero transcript needs at least two reads incident with each phase, hence at least 3G reads. If it stops at 3G, change the final report to 1. The clean input and either endpoint singleton of that edge then remain viable (each with one lie), so another read is needed. This extra read can use a distinct copy of the same phase comparison. The corresponding Petersen quotient is simple, so it instead needs two repair reads.

Independence is at the physical edge-report level. A wrong phase copied to both rails defeats the guarantee.
