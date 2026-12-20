# Pair-support read budgets alternate between fractional and integral vertex cover

In the [noisy zero-test multicover](zero-test-multicover-with-lies-and-erasures.md), assume each inclusion-minimal rival support is a pair. Regard the pairs as edges of a simple graph \(G\) on the observation sites. Larger rival supports do not change the result if they all contain a pair edge. Denote the integral and fractional vertex-cover numbers by \(\tau,\tau_f\), with the fractional constraints \(u_i+u_j\ge1\) on every edge and \(u_i\ge0\). The exact result is
\[
 C_d=d\tau_f+\mathbf1_{\{d\ \mathrm{odd}\}}(\tau-\tau_f).
\]
Thus the only integer penalty is the ordinary vertex-cover gap, paid once for an odd demand. In particular
\[
 A(t,e)=(t+1)\tau_f+\mathbf1_{\{t\ \mathrm{even}\}}(\tau-\tau_f)+t+e,\qquad
 F(t,e)=(2t+e+1)\tau_f+\mathbf1_{\{e\ \mathrm{even}\}}(\tau-\tau_f).
\]
For singleton supports, assign each such vertex \(d\) reads, remove it and its incident edges, and apply the formula to the rest.

## Proof

Use a half-integral optimum \(u\) for the fractional cover. For completeness, take an extreme minimizer in the unit cube. On the vertices with fractional coordinates, tight edge equalities alternate the two values \(a,1-a\) along each component. Any bipartite component permits a small two-sided alternating perturbation, contradicting extremality; an odd cycle forces both values to \(1/2\). Thus the values are \(0,\frac12,1\).

For an even demand \(2k\), \(2k u\) is an integral feasible read allocation and the fractional lower bound is tight.

For demand \(2k+1\), truncate any integral allocation to the interval \([0,2k+1]\). The sites with \(c_i\ge k+1\) are a vertex cover. For each \(j=1,\ldots,k\) consider the 2-cover
\[
 \mathbf1_{\{c_i\ge j\}}+\mathbf1_{\{c_i\ge 2k+2-j\}}.
\]
It is feasible on each edge: if one endpoint is below \(j\), the other is at least \(2k+2-j\); otherwise both contribute at least one. These \(k\) two-covers and the middle vertex cover sum to the original allocation. Hence the cost is at least \(2k\tau_f+\tau\).

The reverse inequality follows by taking \(2k u\) and any integral minimum cover and adding the vectors. No compatibility assumption on their supports is necessary.

## Examples and connections

* A 5-cycle has \(\tau_f=5/2,\ \tau=3\). Two lies require 10 adaptive and 13 fixed reads (no erasures).
* The Petersen graph has \(\tau_f=5,\ \tau=6\). Any regular graph with positive degree has fractional cover number half its order by summing edge inequalities and taking \(u_i=1/2\). The Petersen graph can be drawn as the disjointness graph on pairs from five labels: a largest family of mutually intersecting pairs has size four (either a star or, if no common label, a triangle). Its two-lie budgets are 18 adaptive and 26 fixed.
* In the complete eight-lane support graph, \(\tau_f=4,\ \tau=7\), recovering 17 adaptive and 23 fixed reads under two lies. In a bipartite support graph, integral and fractional vertex cover agree, so there is no odd-demand penalty. The matching lower bound and its equal minimum-cover upper bound show this directly.

The graph here is on **difference supports**, not on the original arc incidences or on prime values. The abstract move is the same as retaining the named pair support in the [prime coarse endpoint observer](gilbreath-prime-coarse-endpoint-pair-query-budget.md). A graph on possible rivals that does not record which observations differ cannot be substituted for this graph.
