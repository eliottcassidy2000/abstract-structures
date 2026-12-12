# Polynomial-hierarchy noncollapse: a marked depth test and its limitations

**Target: ordinary, unrelativized Boolean PH**, with strictness at every successive alternation level. A separation of restricted formulas, arithmetic models, or relativized classes is not this statement.

## Read the mechanisms

[Rossman–Servedio–Tan](https://arxiv.org/pdf/1504.03398), §§7–11, separate adjacent depths on the Sipser family. Adaptive block projections simplify a putative lower-depth approximator via a switching lemma while the target survives with controlled bias. A final coupling reconstructs uniform inputs. The hierarchy theorem is almost sure **relative to a random oracle**, not unrelativized. A transfer must specify the query access, distribution and approximation guarantee that it preserves. [Raz–Tal](https://eccc.weizmann.ac.il/report/2018/107/) is a different black-box separation, not PH noncollapse.

[OpenAI's paths/trees/grids manuscript](https://github.com/openai/math/blob/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/build/intro.tex) concerns arithmetic models. Its coefficient tensors glue incident labels across edges; model-specific cuts expose formula, branching-program and circuit costs. Arithmetic operations and border-size comparisons are not Boolean alternating polynomial-time verification.

## Exact tournament test

Use two marks \(r\to s\) and one leaf \(z_{ijk}\) per input, with \(s\to z_{ijk}\) fixed and \(z_{ijk}\to r\) iff \(x_{ijk}=1\). Fix within-leaf order. Each rooted directed triangle reads exactly one independent bit; there are \(abc+2\) vertices. Fixing an arc or identifying arc bits implements literal projections with both marks retained, not vertex contraction.

Consider \(F=\bigwedge_{i=1}^a\bigvee_{j=1}^b\bigwedge_{k=1}^c x_{ijk}\). Its exact DNF requires \(b^a\) terms. Every minimal true assignment chooses one complete \(c\)-block in each row; a term true there must require every positive bit of that assignment, otherwise flipping an omitted bit contradicts correctness. Thus each term covers at most one minimal true assignment; expansion attains the count. Dually a maximal false assignment chooses one false row and exactly one zero in each of its \(b\) blocks, giving exact CNF size \(ac^b\). Negated literals do not help either argument. At \(a=b=c=w\), a width-\(w\) three-layer formula needs \(w^w\) DNF terms and \(w^{w+1}\) CNF clauses on \(w^3+2\) marked vertices. This is an exact depth-two benchmark, not a PH separation.

## Hostile transfer: large cut rank is compatible with AC⁰

In the graph state-sum tensor, an index at a vertex lists its incident labels from \([q]\). The coefficient is one iff endpoint labels match along every edge. Flatten across a vertex cut \(S\mid T\). After deleting rows and columns violating internal edges, crossing-label assignments split the matrix into \(q^{|\delta(S)|}\) disjoint nonempty all-ones blocks. Its rank is exactly \(q^{|\delta(S)|}\) over any field. Yet the Boolean predicate on **explicitly supplied** labels is an AND of bitwise equalities, in AC⁰. The high cut rank alone does not force Boolean depth.

**Next obligation.** Pick a uniform language whose input is shorter than its full marked witness table. Specify efficient literal projections on the succinct input and explicitly separate quantified choices from supplied data. A candidate separation must survive removal of the oracle. The benchmarks above validate scopes and negative controls while that unrelativized step is missing.
