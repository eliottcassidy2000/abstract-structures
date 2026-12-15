# A second-moment hole beyond all grouped union cuts

[Hardy's grouped union test](https://github.com/eliottcassidy2000/math/blob/a9a8ceb86edd587671692fb5df7b1469aa2c9a5e/research/moore52-grouped-union-cut-beyond-single-part-per-row.md) uses two parts from the same marked mover row. Even the whole family of such first-order union inequalities is not enough. The next obstruction is the integer second moment of outsider multiplicities.

Let the outsider set have size N. In each marked row i select any number k_i of its disjoint parts, with total size L_i. Pick any realizations and let z_x be the number of selected row unions containing outsider x. Distinct parts from different rows intersect in at most one outsider. Then with L=ΣL_i, q=floor(L/N), and r=L−Nq,
```
 N binom(q,2) + r q  ≤  Σ_x binom(z_x,2)
                     ≤  Σ_(i<j) min(L_i,L_j,k_i k_j).
```
The left inequality is exact integer convexity: shifting one unit from a count to another at least two smaller strictly improves the square sum until the counts differ by at most one. The right inequality counts all cross-row intersections once. For L≤2N the new lower bound is just max(0,L−N), so it is exactly the usual first-order Bonferroni obstruction there. Past 2N it can be strict.

## An explicit named stock that separates the tests

Mark a 13-element block among 52 movers, leaving N=39 outsiders. Prescribe eleven rows (8,7,1^24) and two rows (8,7,5,1^19). Off the marked block prescribe one block of size 13 and one of size 4. Include the marked block itself. The pair totals are correct: the rows consume 11·49+2·59=657 outside pairs, leaving 84=binom(13,2)+binom(4,2). The entire named pair LP is also feasible: distribute each row part type uniformly over the outsider subsets of that size for that marked row, and each off-block type uniformly over all outsider subsets of the stated size. Each marked-outside pair then receives weight one, each outside pair receives total weight (657+84)/741=1, and the marked block covers its own pairs. Every pair of marked rows fits integrally: their large parts can be disjoint if total size is ≤39, and for the two rows of large total 20, overlap them in one point only, then fill remaining singleton parts.

**Every grouped first-order cut passes**, even with the pair caps tightened to min(L_i,L_j,k_i k_j). To see this, remove selected singletons one at a time. If removing one lowers some pair cap, the Bonferroni lower bound L−Σ cap does not go down, since the sum of caps drops by at least one. Otherwise both L_i and k_i k_j fell while every cap stayed fixed. Each cap incident with i must then equal the other row's size L_j. Those incident caps alone cancel all other row sizes, so the current bound is at most L_i≤39. Thus an offending cut would survive removal of every singleton. With only nonsingleton parts, a one-part selection has size at most 8, a two-part selection at most 15, and a three-part selection at most 20. For a,b,c rows selecting respectively one, two and three parts (c≤2), the ordinary upper cap is Σ k_i k_j. Its Bonferroni lower bound is at most
```
L − Σ k_i k_j ≤ (17P − P²)/2 ≤ 36,     P=a+2b+3c.
```
Indeed 2L+Σk_i² ≤ 17a+34b+49c ≤17P. For nonsingleton parts, the tightening by L_i,L_j never reduces k_i k_j because k_j≤3 and each part has size at least 5.

But take the 8- and 7-point parts from six of the ordinary rows. Then L=90 and N=39. Balanced multiplicities already create 27·1+12·3=63 repeated pair incidences. The fifteen row pairs can supply at most 15·4=60. Hence no integral completion exists, even though the full collection of grouped first-order union cuts passes. The 52-move stock has duplicate charge 12+13·39+12+3=534, corresponding to 768 surviving sites in the raw deletion identity. This rejects this stock, **not** the entire numerical profile; no claim is made that it passes every spectral or graph-specific requirement, or that the degree-57 Moore graph exists.

The useful transfer to the deck Ferrers question is that preserving all pair totals, and even every first-order grouped capacity cut, can still miss the minimum possible **integer multiplicity** of an actual packing. The moment here is on named outsider incidences, not a density or a norm of the whole graph.
