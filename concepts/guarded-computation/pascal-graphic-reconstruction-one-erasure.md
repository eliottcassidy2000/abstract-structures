# When a graph-cut restriction still decodes after one erased read

Start with the [maximum graphic restriction recursion](https://github.com/eliottcassidy2000/math/commit/032c90bb82299dd816fa5d6d43e56cdabe0be595). Mere puncturing does not guarantee redundancy, but a maximum-cardinality graphic restriction always reconstructs the noiseless full word. There is also an exact criterion for reconstructing from a graphic restriction after losing any one named read. This is over the prime field, not an integer lift.

Write P=pM, H=tM+J with 1≤J≤M, as in the source. For **one erasure**, the largest feasible number of retained reads is as follows (where “impossible” means no full-rank graphic restriction can tolerate one erasure):

* **t=0:** the same maximum as for noiseless graphic restriction. Retain all p parallel copies of each chosen base read.
* **t≥1, J<M:** feasible if and only if the **full** base code C(M,J) is graphic. If feasible, the largest size is exactly M(t+1), with t+1 evaluations in each block.
* **t≥1, J=M, t≤p−2:** the largest size is M(t+2), namely one independent cycle per block.
* **H=P:** impossible, including P=1. The code is the full space, so every read is essential.

**Noiseless reconstruction.** In any representable matroid, if the selected columns fail to span, add an outside column outside their span. It is a coloop of the enlarged restriction, so for a graph representation it can be attached as a bridge. Thus a maximum graphic restriction necessarily spans. In linear terms every omitted evaluation is a known linear combination of retained evaluations. This says nothing about corrupt values.

**One-erasure proof.** Full rank and no coloops is equivalent to reconstruction after any single deleted read (the erased position is known). At t=0 the parallel extension always removes all coloops if each chosen coordinate is repeated p times; the chosen base restriction can be maximum and so spans by the previous argument.

At t≥1, a block with fewer than t evaluations cannot span its t private slots. Exactly t evaluations split off as coloops by private Vandermonde invertibility. Therefore every block must be active: at least t+1 finite evaluations, so that contracting t private evaluations in every block gives the complete base code as a minor. If the base is not graphic, neither is the retained code. If J<M, the full base code is transitive on its columns and has no coloops. The source's infinity obstruction then forces exactly t+1 evaluations in every block. Their cut representation replaces each old edge by a path; subdivision leaves every edge on a cycle when its original edge lies on a cycle. This realizes the sharp size. If J=M the blocks are independent; each thin block is a bunch of bridges, and each block of t+2 evaluations is one cycle with no coloop. More than t+2 would force the four-point minor, so the formula follows.

For example, at period 9 over F3, cutoff 4 retains six reads and tolerates one erasure (three two-edge paths in parallel). At cutoff 5, the largest noiseless graphic restriction retains seven, but always leaves a bridge if it keeps seven. For one-erasure reconstruction the optimum is six, realized by a subdivided triangle. This is the distinction between selecting the largest possible footprint and keeping a second route through every attachment.
