# Repeating pair panels cannot save a report against one bad pair law

Keep the [trusted empty/singleton stage](https://github.com/eliottcassidy2000/abstract-structures/blob/f1a2cdb4f254b94c06ac71d4119098430daf3093/abstract-concepts/gilbreath-two-name-trusted-stage-pair-erasure-sharp.md), but now allow arbitrary nonnegative integral multiplicities of every pair panel. There are n≥4 names, a fixed nonzero deletion probability less than one, and N=binom(n,2) pair types. To obtain pair-report distance at least d, the exact minimum total multiplicity in two infinite families is:

| Required distance | Minimum number of pair reports |
|:--|--:|
| d = 4b−1, b≥1 | bN−1 |
| d = 4b, b≥1 | bN |

Thus even with repetitions, correcting one bad pair law (distance 3) requires N−1 reports, while surviving three erased pair reports (distance 4) requires N. More generally use d≥s+2e+1 for s erasures plus e arbitrary errors. This is about reconstructing inclusion moments; it assumes the shallow reports themselves cannot fail and uses only fixed pair tests.

## Loop to graph

Since the vertex incident totals are trusted, a difference of two two-name moment vectors is an edge vector with zero unsigned incident sum at every vertex. Its number of differing reports is the sum of the queried multiplicities of its nonzero edges. In particular any 4-cycle gives an alternating signed perturbation and therefore must carry at least d total reports. Such a perturbation can be embedded in an interior early law by changing only size-two atoms; the other inclusion layers are unchanged. Conversely every nonzero kernel vector has at least four edges of support, because a simple graph on at most three edges is a forest or an independent triangle. Giving each pair b reports, and dropping one copy of one pair when d=4b−1, proves both upper bounds.

For d=4b, average the necessary 4-cycle constraint over all 4-cycles of the complete graph. Each pair is equally represented, so the average multiplicity per pair is at least b.

## A sharp integral four-cycle inequality

For d=4b−1, write a(i,j)=b−w(i,j) where w is report multiplicity. Every 4-cycle then has a-sum at most one. The following statement does not require nonnegative w: **any integer edge labeling of K_n with every 4-cycle sum at most one has total S at most one**.

For n=4, the three different 4-cycles cover each edge twice, so 2S≤3, and S is integral. Suppose a first counterexample exists at n≥5. Put R_i=sum_j a(i,j). Deleting vertex i gives S−R_i≤1 by minimality, so **every R_i≥1**. Choose an edge uv with a=a(u,v)≥1, which exists since S≥2. Let m=n−2 and sum the 4-cycle inequalities `(u,v,x,y,u)` over all ordered distinct x,y outside {u,v}. The internal edges occur twice and each joining edge occurs m−1 times. Substituting S and the two degree sums yields
```
2S ≤ m(m−1) − (m²−3m+4)a − (m−3)(R_u+R_v).
```
With m≥3, a≥1 and R_u+R_v≥2, the right side is at most **2**, a contradiction. Hence the total saving from b copies of every pair is at most one, attained by the construction above.

The proof uses named cycle constraints and integrality. A real-weight relaxation could put b−1/4 units on every pair, saving N/4; that does not correspond to a valid number of physical reports. Distances congruent to one or two modulo four are not settled here.
