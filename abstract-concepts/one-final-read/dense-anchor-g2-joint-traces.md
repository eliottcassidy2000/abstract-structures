# One final read for the entire finite fiber

**Mechanism.** On a compact smooth semialgebraic $d$-manifold without boundary, $d>0$, an adaptive scalar decoder needs at least $d+1$ reads when each individual measurement is smooth. After each fixed transcript keep a connected closed smooth level component, choosing a regular value of the next nonconstant measurement. Even after $d-1$ reads a positive-dimensional closed manifold remains, which cannot embed in the line. This holds even when the query selection itself is discontinuous. If the first $d$ probes have finite fibers and a single allowed probe can separate an arbitrary finite list, the bound is sharp. No stability is promised.

Applications: [G₂ mixed cubics with positive coefficients](https://github.com/eliottcassidy2000/each-problem/commit/bc5674ee61aea5b46f9adc29dc28dcb1b9d2ccf8) versus [original-label Fano adversary](https://github.com/eliottcassidy2000/each-problem/commit/4f77b394db27814309d8dffe97373727ce175f0f). The latter costs more precisely because one named probe need not separate a finite list.

## Compact G₂: exact 14m+1 literal word traces after a dense anchor

In the [dense-anchor trace setting](https://github.com/eliottcassidy2000/each-problem/commit/0eb6f335e0590cc4af7afcd24b61aa880b7af83d), let the already decoded anchor matrices generate a dense subgroup of the compact real $G=G_2$ in its standard seven-dimensional representation. Fix a frame realizing these anchors. Identify $m\ge1$ additional unknown matrices $A_i\in G$ by ordinary traces of words in anchors and unknowns. Allow length to depend on the anchors, and exact real answers. Then the sharp adaptive worst-case number is **$14m+1$**. This includes all exceptional fibers, not just generic inputs. The last word may use every new matrix; the preceding words use just one occurrence of one new matrix.

1. The real span of $G$ is the full matrix space: the standard representation is absolutely irreducible (alternatively use transitivity on the unit sphere by [basic triples](https://math.ucr.edu/home/baez/octonions/node14.html), irreducibility, and odd dimension to rule out a complex or quaternionic commutant, then the real double centralizer theorem). Thus for any nonzero complex matrix $D$, some $W\in G$ has $\mathrm{tr}(WD)\ne0$. For finitely many $D$ simultaneously, the good sets are open dense by real analyticity and connectedness, hence one literal anchor word works. Positive words suffice since in a compact group inverses are limits of positive powers.

2. Choose 14 anchor words so their trace functionals on a single matrix have only finite fibers on $G$. Indeed take the complex projective closure of the real matrix group in the affine chart, of dimension 14 by semialgebraic dimension. Its part at infinity has dimension at most 13. At each stage select one nonzero direction on every remaining irreducible component at infinity and choose a word as in step 1 avoiding all their zeros. Intersect with its trace kernel. Dimension drops at each stage. Every fiber of the 14 reads is now finite: a positive-dimensional projective component of the homogenized fiber would have to meet infinity. Reuse these same words for each of the $m$ matrices. Only finitely many tuples remain.

3. One final question separates the whole list. For two distinct candidates $A,B$, the function
$$
 (W_1,\ldots,W_m)\longmapsto
 \mathrm{tr}(W_1 A_1\cdots W_m A_m)-\mathrm{tr}(W_1 B_1\cdots W_m B_m)
$$
cannot vanish identically on $G^m$. Otherwise multilinearity and the span property allow each $W_i$ to be an arbitrary matrix unit $E_{a_i b_i}$. Thus $\prod_i(A_i)_{b_i,a_{i+1}}=\prod_i(B_i)_{b_i,a_{i+1}}$ for all independent index choices with cyclic subscripts: the complete simple tensors agree. Nonzero pure tensors have unique factors up to rescaling, and determinant one in odd dimension forces every real scale to equal one. Contradiction. Avoid the finite collection of zero sets at once by connectedness, analyticity and density. The single trace of that interleaved word distinguishes the entire list.

4. The domain $G^m$ is a compact manifold of dimension $14m$. There is no residual anchor conjugation since the dense subgroup's centralizer in $G$ is trivial by the span property and determinant one. The regular-value lower bound applies since each word trace is smooth. Even arbitrary adaptive word selection cannot use only $14m$.

This is query complexity only, not a polynomial-time solver, a fixed nonadaptive embedding, or a global G₂ occurrence result. Both odd dimension and a known dense anchor are substantive: for an even special orthogonal group one copy of each unknown in the last word can miss two simultaneous central sign reversals. Without the span hypothesis even the matrix-unit test can fail.
