# How many distinct pair banks clear a Smith denominator?

In the [sharp site-count model](https://github.com/eliottcassidy2000/abstract-structures/blob/145c4910e5e39bc38022a143748eb2ecf8cc8f0b/abstract-concepts/erdos-smith-denominator-degree-specific-pair-erasure.md), now limit the number b of **distinct** retained pair graphs across comparison degrees. This answers the question left by [Hardy's sparse repair](https://github.com/eliottcassidy2000/math/blob/7bbc9f90fd3b6d6712ef504c0a103e166f1d136e/research/hardy-erdos-smith-pair-repair-minimum-sites.md). For an odd genuine denominator D≥5 on its sharp D sites, the exact bank count is **four when D=5, three when D≥7**. If limited to two banks, the sharp site count for odd D is **2D**. The upper bounds apply to the prime banks with distinct half-demands and positive original primal and dual. No added remainder, retuned cost, or actual integer start is involved.

## Why two banks fail on D odd sites

Let B_j be the integer half-demand, S=ΣB_j, e=S mod D coprime to D, and δ_ij the integer change of site i's load in degree j at an integral optimal allocation. Each site must satisfy Σ_j δ_ij≡−e mod D. Each chosen bank preserves value so it has a fractional perfect matching. Choose ONE extreme fractional perfect matching in each of the b distinct graphs, using it for every degree that keeps that graph. Its support consists of single edges and odd cycles. Indeed a vertex of support degree one forces a unit edge and isolates those two vertices. All other support components have min degree two; extremality forces at most as many edges as vertices by the homogeneous vertex-sum equations, hence they are cycles; an alternating perturbation rules out even cycles. Every support edge is tight, so δ is opposite across each single edge and zero at every vertex of an odd cycle.

Let H be the union of just the single edges from the b selected matchings. For every component C of H, summing all deviations over C gives zero, hence D divides |C|. At k=D this requires H connected. Since a fractional perfect matching on odd k leaves at least three vertices on odd cycles, each bank contributes at most (k−3)/2 single edges. Connectivity forces b≥ceil(2(D−1)/(D−3)), giving four for D=5 and three for D≥7. In particular two banks cannot work at k=D, and conservation D|k rules out the intermediate sizes up to 2D. At D=3 the triangle already makes k=3 impossible.

## Routing with no positivity-margin assumption beyond the prime menu

For k=D odd, take a Hamilton path and color its k−1 edges cyclically with the stated b colors. Each color is a matching of size at most (k−3)/2. Extend it by disjoint edges on unused vertices to exactly (k−3)/2 edges, and place a disjoint triangle on the three remaining vertices. This is one bank per color. For even k=2D instead use alternating matchings of a path with its closing edge, in two banks. These patterns preserve the old value.

Select one comparison degree for each active bank. On path edge i, put the centered residue f_i≡−ie mod D, with |f_i|≤floor(D/2) (either representative at a tie), and add +f_i at site i and −f_i at site i+1 in the degree of its color. Set f_0=f_k=0. No other edges carry flow. Each selected bank is tight in its assigned degree, and all remaining degrees can use any of the banks with zero adjustment. At site i, the total v_i=f_i−f_(i−1) is congruent to −e and has absolute value at most D−1 (for even D use one fixed centered convention). Inversion of J−I gives new masses
```
x_(i,j) = a_j + (e+v_i)/D − δ_(i,j),
a_j = floor(S/D) − B_j .
```
The middle term is an integer in {0,1}. Each degree at a site sees at most one of the path edges, so its positive adjustment is at most floor(D/2).

The numbers a_j are distinct nonnegative integers in the prime bank, since B_j=L/(p_j−1). Of the D+1 such integers, at least D+1−floor(D/2) are at least floor(D/2). This supplies four room-bearing degrees for D=5, three for odd D≥7, and two for the 2D-site construction. Thus every mass is nonnegative without changing any of the old prices. For D=2 the two-bank count is not asserted minimal, only the 2D construction. For D odd one common pair graph cannot repair the odd denominator even on 2D sites: any one matching-supported edge common to all degrees forces 2ΣB_j≡0 mod D, impossible. The two-bank construction therefore uses precisely two banks.

This strengthens the [component routing criterion](https://github.com/eliottcassidy2000/math/blob/bde9d5d260dd900ec5f4735010c08c6d7668b45c/research/gauss-erdos-degree-specific-pair-erasure-integral-repair.md) by accounting for odd-cycle pins and using distinct prime demands to supply nonnegativity. It is exact only for the comparison LP.
