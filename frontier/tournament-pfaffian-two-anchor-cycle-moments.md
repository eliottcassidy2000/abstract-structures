# Two anchors make Pfaffian dependence exactly a cycle-space test

Let A be a fair skew tournament matrix. Fix two vertices u,v and a set of leaves disjoint from them. For each leaf pair xy, let B_xy indicate that the Pfaffian on {u,v,x,y} has absolute value 3 (rather than 1). The signed moment for every set F of distinct leaf pairs is
```
E product_{xy in F}(4 B_xy − 1) = (−1)^|F| if every degree of F is even;
                                  0 otherwise.
```
This specifies the entire joint law, not merely a covariance bound. In particular, a tested family is independent exactly when its leaf graph is a forest. For a graph of girth g, all proper edge subsets of a shortest cycle look independent and the first nonzero mixed moment occurs at order g.

## Proof

Take the ordering u,v,x,y. Write s_x=A_ux A_vx, independent fair signs across leaves. The last two terms in
```
Pf(A[u,v,x,y]) = A_uv A_xy − A_ux A_vy + A_uy A_vx
```
have the same sign exactly when s_x s_y=−1. Given all anchor edges, on such a cut edge exactly one fair sign A_xy also aligns the first term. These sign tests are conditionally independent for distinct pairs. Thus E[4 B_xy−1 | anchor edges] = −s_x s_y. Multiply and average; each leaf sign occurs to the power of its degree in F. A nonempty cycle witnesses failure of independence; if there is no cycle, every nonempty F has an odd-degree leaf and the vanishing moments characterize the product Bernoulli(1/4) law.

Equivalently, select a fair random cut on the leaves and independently retain each cut edge with probability 1/2. For a prescribed leaf graph H with e edges, v vertices and c components, all its marks are high with probability zero if H is nonbipartite and 2^(c−v−e) otherwise. For a simple cycle of length r, this is (1+(−1)^r)/4^r. The three pairwise independent marks of a leaf triangle never all occur, although independence predicts 1/64. For a 4-cycle the all-high probability is twice the product value.

The centered-moment law was also replayed exhaustively on all 1,024 five-vertex and 32,768 six-vertex tournaments for all subsets of the leaf pairs.

## Structural links and limits

The pairwise overlap kernel does not see this example: every pair of triangle minors overlaps in just three vertices. The invisible register is the cut constraint, not the individual minor. It is a leaf-graph version of a signed four-cycle port, the odd/even distinction in petal gluing, and the Petersen-seam distinction between counts and named partners. This is a model for why pairwise overlaps cannot certify a global palette. It does not give an Erdős #151 selector, or a bound on prime gaps.
