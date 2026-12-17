# Tournament overlaps, Frobenius probes, and integral tensor transport

The [independent Lean verification](https://math.mit.edu/~drew/alpoge-anon-claude/) verifies the 41 published statements. It is not a declaration of Alpöge's definition: [Scholze reports that Alpöge told him the definition is absent from the release](https://mathoverflow.net/questions/518553/would-a-shtuka-over-operatornamespec-bbb-z-prove-effective-results-in-numbe/519575#519575). [Ulam's Definition 5.3](https://www.ulam.ai/archive/shtukas-over-spec-z.pdf#page=14) is an explicitly attributed reconstruction: first an arithmetic object with real rank, Gaussian filtrations, local relative indices, cross-prime product inequality, and reductions; then it tests invariance of image dimensions against the Frobenius twist of residue-field matrices (nontrivial over the geometric residue field, not just over the prime field). It is not an authenticated substitute for the unpublished definition. The linked elliptic-curve discrete-logarithm preprint is not used in the implication below.

## 1. Which overlap complex?

Replace each vertex of a directed triangle by a nonempty transitive chain, orienting cross arcs cyclically. A face of the transitive-set complex meets at most two chains, and any subset of two chains is a face. Its three maximal facets are therefore the pairwise unions of chains. Every pair of facets intersects in a simplex (one chain); the triple intersection is empty. The face complex and the actual nerve are both homotopy equivalent to a circle. The clique complex of the pairwise-overlap graph instead fills the triangle and is contractible. This is not a disagreement between the full nerve and the face complex; it is a disagreement after discarding the triple-intersection field.

The cyclic-triple hypergraph of this same tournament is the complete tripartite transversal hypergraph. It can be formed without recording the direction of circulation. Passing to the converse therefore does not change it. It reverses a chosen orientation of the nerve circle and sends the marked transport below from \(u\) to \(u^{-1}\). Keep the circle orientation as part of the mark if tensoring on the same nerve.

## 2. Same Frobenius and local ranks, different integral tensor

On the three-facet cover, take a rank-one line on each chart, with units \(1,1,u\) as transports once around the nerve. Put \(R=\mathbb Z_p\), or \(W(\overline{\mathbb F}_p)\) with coefficient Frobenius; the units below lie in the fixed subring \(\mathbb Z_p\), so that Frobenius commutes with transport. Eliminating the two identity overlaps leaves the two-term complex
\[
R\xrightarrow{u-1}R.
\]
If \(u-1\) has valuation \(a>0\), its only cohomology is \(H^1=R/p^a\); if \(u=1\), there is one free copy in each of degrees 0 and 1.

Fix odd \(p\), and take \(u=1+p^a\). The two pairs of lines \((L_u,L_u)\) and \((L_u,L_{u^{-1}})\) are indistinguishable by chart ranks, ordinary Frobenius rank tests modulo \(p\), the complete gluing diagram modulo \(p^a\), and even both separate integral cohomology groups. Their internal pointwise tensors on the same nerve differ:
- \(L_u\otimes L_u\) has \(H^1=R/p^a\), since \(u^2-1=(u-1)(u+1)\) and \(u+1\) is a unit.
- \(L_u\otimes L_{u^{-1}}\) has free cohomology in degrees 0 and 1 because the transport cancels.

Thus even an entire list of **separate Smith forms** is not a tensor-compatible compression. A sufficient exact marker for this rank-one test is the **relative transport on the same oriented overlap**. The product of independent circles is a different operation: its cochain complex is the Koszul complex on the \(u_i-1\). Over a DVR a unimodular change takes that list to \((p^m,0,\ldots,0)\), where \(m=\min_i v_p(u_i-1)\) is finite. In degree \(j\ge1\) its cohomology is \((R/p^m)^{\binom{r-1}{j-1}}\), and in degree zero it vanishes. This external tensor sees the smallest valuation, not cancellation of relative orientations. Neither result asserts any obstruction to the complete system of global axioms in the Ulam reconstruction; neither constructs an absolute shtuka.

## 3. Exact small test for the Frobenius-rank clause

For actual hyperplanes \(S\subset K^n\), \(K=\mathbb F_{p^e}\), a rank-one row \(t\) has image rank zero on \(S\) exactly when its projective row is the annihilator point \(s\) of \(S\). A comparison of \(t\) and \(t^{(p)}\) detects failure exactly on the two endpoints of the directed edge \(([t],[t^{(p)}])\) in the Frobenius orbit of projective rows, provided they differ. For every orbit of length \(d>1\), every endpoint must be tested by some edge. The minimum number of edges is \(\lceil d/2\rceil\), attained by adjacent pairs (plus one edge for an odd leftover). Contributions add across orbits. Adaptivity cannot improve it: a Frobenius-stable hyperplane gives only equality replies, and every undetected nonstable hyperplane follows that same branch. This is a budget for *one yes/no rank-equality comparison* per row, not for reading two separate raw ranks with their individual values.

The number of length-\(d\) orbits, for \(d\mid e\), is
\[
\frac1d\sum_{c\mid d}\mu(d/c)\frac{p^{cn}-1}{p^c-1}.
\]
Indeed, a projective point fixed by the \(c\)-th Frobenius has its first nonzero coordinate normalized to 1, so its remaining coordinates belong to the fixed subfield. For \(p=2,e=3,n=2\) there are three fixed points and two three-cycles, hence exactly four rank-equality comparisons. For \(p=2,e=2,n=2\) there is one two-cycle and one comparison suffices. This is a precise residue test and does not recover the integral transport in section 2.

## Three archive tests

- [March uniform-hypergraph census](https://github.com/eliottcassidy2000/math/blob/8c33d8d9df1f5629767ef4dbc23d0d58fb629c40/04-computation/b_3uniform_v2.txt): at four vertices there are five unlabeled 3-uniform hypergraphs (one per edge count). On three named facets here, keeping the 3-way intersection bit is what distinguishes a filled nerve from an unfilled cycle, despite identical pair-overlap graph.
- [September residual hypergraph](https://github.com/eliottcassidy2000/math/blob/f9d08f0980049bf06e1072c6ad3ccee5a5265197/01-canon/theorems/THM-4307-lrc14-endpoint-595-support-threshold-residual-hypergraph-compression.md): disjointness at a body was not a valid witness without activity at its *named pair*. In the tensor test, cohomology at an individual loop likewise is not a joint witness without retaining its named orientation.
- [October intransitivity census](https://github.com/eliottcassidy2000/math/blob/62430ddb33e685494ae50f00d05e24c837bb3e02/01-canon/theorems/THM-4803-intransitivity-is-the-relation-modulo-its-modular-tree-and-a000568-from-the-prime-cycle-index-census.md): the cyclic-triple hypergraph forgets converse choices in the modular tree. On the cyclic blowup this loss is nontrivial after tensoring with a second fixed line: a converse changes \(u\) into \(u^{-1}\), flipping a torsion tensor into a free one.
