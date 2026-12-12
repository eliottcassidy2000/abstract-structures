# All closed permutation words still miss an open transport

This strengthens [the two-fold closure kernel](permutation-closures-miss-potentials.md). Even if a closed circuit may use the unknown board arbitrarily many times and may insert arbitrary permutation registrations between copies, there is an exact finite classification of what it can see.

Work over Q and let V=L⊕W, where L is the constant line and W is the coordinate-sum-zero space. Write an unknown matrix in these blocks as
```
A = [[a,b],[c,D]].
```
Every permutation preserves the splitting. The collection of labeled values tr(P_1 A P_2 A … P_k A), for all permutations and all k≥1, is equivalent to just the three reads **a, D, cb**. In particular words with at most two copies of A already give the entire closed information. Here cb is the operator on W obtained by traveling from W to L and back.

**The probe algebra.** The Q-linear span of permutation matrices is precisely the block-diagonal algebra Q⊕End(W). The averaging operator J_all/n projects to L. For each transposition, I−P is the rank-one operator (e_i−e_j)(e_i−e_j)^T. The linear span is an algebra. Products of these operators for the differences e_i−e_n generate all outer products of those differences, since their mutual dot products are nonzero. Those differences form a basis of W. Thus arbitrary block-diagonal probes can be synthesized by signed linear combinations of physical permutations.

**Recovery.** A single A gives a and each matrix coordinate of D by the nondegenerate trace pairing. Two copies give tr(P_L A E A)=b E c for every E on W; this recovers cb. Conversely expand any trace as a sum over closed paths on the two block labels. A path that crosses from one block to the other must cross back equally often. Its mixed contributions therefore group into factors b E c, with E assembled from D and the W parts of the probes. The remaining factors are powers or products of the scalar a. So the three reads suffice at every depth.

If cb is nonzero, rank-one factorization determines the open blocks only up to (b,c)↦(t b,t^−1 c) for nonzero t. Equivalently one may rescale the constant line relative to W, a gauge which commutes with every allowed registration. If cb vanishes, at least one of the two directions vanishes and the other one is completely invisible to closed words. This is not a claim about arbitrary marked open probes.

**Binary witness surviving both diagonal folds and all word lengths.** Let u be the indicator of any proper nonempty union of mirror groups, v=1−u, and use the two binary boards A=uv^T and B=vu^T. They have the same two folded sums and are distinct. The involution C=2J_all/n−I fixes the constant line and negates W. The W-components of u and v are opposite, which shows B=CAC. Every permutation commutes with C, so every registered trace word agrees, and even the full characteristic polynomial of every registered product agrees. This proof is over Q but the original binary products are integral, so equality holds without a restriction on the residue characteristic when reduced after the computation. The hidden open arc is the orientation between the two mirror-stable groups.

**Arithmetic design rule.** The two-sheet return calculus must retain the open arrows (or a specified marking identifying the gauge) if later contractions may attach probes that are not permutations. Merely adding longer or more varied closed circuits cannot do it. In the fully registered setting a single arbitrary matrix unit reads a chosen open entry, so the failure comes exactly from restricting boundary transport to permutations, not from multiplication itself.
