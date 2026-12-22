# Closed generating function for the next-to-last regular trusted-span frontier

At length L≥6, required distance d=L−2, maximum paid length L−3 and minimum read count ceil(L(L−2)/2), there is an all-length exact enumeration of labelled physical banks for unrestricted positive tapes. Define
```
F(x,y,w;z)=exp(x+y+2w + z(x+2y+w)^2/(2(1−zy))
                       + Σ_{j≥3}(zy)^j/(2j)),
C(a,b,c;k)=a! b! c! [x^a y^b w^c z^k] F.
```
Write B=L−5. Then the count is
```
L even: C(2,B,0;(L−4)/2).
L odd:  C(2,B,0;(L−3)/2)
        + 2 C(1,B,0;(L−5)/2)
        + B C(2,B−1,1;(L−5)/2).
```
The first values L=6,...,13 are **5,66,123,3016,5790,209145,406630,19419582**. This agrees with [Erdős's all-distance actual-prime census](https://github.com/eliottcassidy2000/math/blob/8b59e725e5d7f09132db866ce65d9de2dc58dc9e/research/erdos-gilbreath-all-sharp-actual-prime-bank-multiplicities-and-high-degree-cut-theorem.md) through L=11. The theorem's high-degree cut condition applies since d≥4 and d≥floor(L/2). No new actual-prime lower bound beyond the recorded witnesses is claimed.

## Exact omitted-edge dictionary

Fuse the endpoints into root R. For width L−3 the full allowed graph is complete on L quotient vertices except the missing edge between 1 and L−1, with an extra parallel R contact to each of 3,...,L−3 (there are B). Sites 1,L−1 have degree exactly d, so all their contacts are forced. The remaining interior vertices U={2,...,L−2} each have available degree d+1 at sites 2,L−2 (two type-A vertices) and d+2 at the B middle sites (type-B vertices).

If L is even an optimum must give degree d everywhere, by its total count. The deleted edges inside U form a simple labelled graph G of maximum degree 1 on A, 2 on B. For an A vertex of G-degree k, delete 1−k root contacts uniquely. For a B vertex, delete 2−k of two physical root contacts with multiplicity binom(2,k), equal to 2 only at degree one. The root must lose L−4 edges. The sum of all deleted degree demands at U is 2+2B; subtract the root's removal count and divide by two. Thus G must have (L−4)/2 edges. Every such G and contact choice attains the desired bank, and reconstructs its unique deleted physical set. Connectivity follows from the cited high-degree theorem.

If L is odd, there is exactly one vertex of degree d+1. It cannot be 1 or L−1. If it is the root, the number of R removals falls by one and the count of internal deleted edges becomes (L−3)/2, with all other conditions unchanged. If it is one of the two type-A sites, that site's deletion demand falls to zero and it disappears from the deleted graph; hence use one remaining A site and multiply by two. If it is one of the B sites, that site becomes type C: maximum G-degree 1, with weights 2 at degree 0 and 1 at degree 1, because only one out of the two R contacts need be deleted. Multiply by B. In either promoted-interior case the internal deleted-edge count becomes (L−5)/2. This gives exactly the displayed three summands.

## Why the generating function is small

Graphs of maximum degree two are disjoint isolated vertices, nontrivial paths and cycles. Isolated A,B,C have weights 1,1,2 respectively. A path has two endpoints of aggregate weight x+2y+w and any number of internal B vertices; reversal gives factor 1/2, and z marks each edge. Only B vertices can lie on a cycle; a labelled unoriented cycle of size j≥3 has EGF denominator 2j. Taking the unordered collection of components gives F. Thus the high-degree multiplicity law uses a genuinely different observable from enumerating the original paid banks.

Three archive lenses: [free versus nonfree involutions](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/free-vs-nonfree-involutions-hadwiger-growth-and-the-index-collapse-deathstar-S59y.md) motivates the reversal factor on named paths; [covering-depth distributions](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-covering-depth-distribution-the-master-object-s599.md) suggests retaining degree categories before counting; [polygonal and Zeckendorf additive-basis regimes](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/goldbach-polygonal-zeckendorf-additive-bases-s501.md) suggests using paths and cycles as exact component generators. These are combinatorial analogies, not transfers to the underlying open problems.
