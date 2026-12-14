# Trace reports are circular assemblies of strong tournaments

The [anchored-trace path theorem](https://github.com/eliottcassidy2000/abstract-structures/commit/eb3d51aa0800bc0c31a0fe58003636b401962133) identifies the exact report fiber with cyclic rotations of the linearly ordered strong components. This gives all-order enumeration, including the 728 reports on five labeled vertices and the exact amount of size bias from looking at boards rather than reports.

Let T_n=2^binom(n,2), let T(z)=Σ T_n z^n/n!, and let S(z) be the exponential series for labeled strong tournaments on nonempty sets, including the singleton. Each board is an ordered sequence of strong components, with all arcs between these forward, so T=1/(1−S). If R_{n,m} counts reports with m components, then
```
R_{n,m} = n! [z^n] S(z)^m/m.
R(z,u)  = Σ R_{n,m} z^n/n! u^m = −log(1−uS(z)).
R(z,1)  = log T(z).
```
Indeed distinct component labels make rotation free, with exactly m labeled boards per report. This tracks the actual labels, not a quotient by vertex relabeling. In particular the compact recurrence from T'=R'T is
```
R_n = T_n − Σ_{k=1}^{n−1} binom(n−1,k−1) R_k T_{n−k}.
```
It gives 1,1,4,38,728,26704,1866256,251548592 through orders 1,…,8.

The report distribution under a uniform random labeled board is exactly size-biased by m relative to uniform reports. In particular, the number of labeled boards belonging to reports with m components is mR_{n,m}, and the number of unordered distinct labeled pairs sharing an anchored report is
```
Σ_m binom(m,2) R_{n,m}
  = (n!/2)[z^n] S(z)^2/(1−S(z))^2
  = (n!/2)[z^n] (T(z)−1)^2.
```
This is a count of board pairs, not of ambiguous reports or ambiguous boards.

**Sharp first-order ambiguity rate.** Put N=binom(n,2). A board is ambiguous iff it is not strong. A nonstrong tournament has a nonempty proper directed cut. Singleton cuts are sources and sinks; their event sum is 2n·2^{−(n−1)}, and by the first two Bonferroni terms their union is this sum plus O(n²2^{−2n}). All cuts of size 2≤k≤n−2 together have total probability O(n²2^{−2n}): sizes 2 and n−2 give it directly; for 3≤k≤n/2, k(n−k)≥3(n−3), and summing binomial coefficients gives O(2^{−2n}). By symmetry this covers all sizes. Therefore the ambiguous-board count is
```
2^N (2n·2^{−(n−1)} + O(n²2^{−2n})).
```
Almost all ambiguous boards have exactly two components. If there are at least three and the initial or terminal component has size ≥2, one finds a cut of size 2,…,n−2 either from that component or from its complement. If both are singletons, a simultaneous source and sink costs only O(n²2^{−2n}) in probability. Thus, to leading order, ambiguous reports are exactly half as common as ambiguous boards. A uniformly sampled report is asymptotically ambiguous with probability n·2^{−(n−1)}. This has a different mechanism and scale from the uniform spectral ambiguity of arbitrary square binary matrices.
