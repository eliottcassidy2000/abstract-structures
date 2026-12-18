# The whole unedited E8 weight spectrum from connected eight-vertex graphs

Extend [Hardy’s exact low-weight spectrum](https://github.com/eliottcassidy2000/math/blob/ee6e1277a91363447c0432f24a17817bf29bdf08/research/hardy-kummer-e8-low-weight-spectrum-zero-graph.md) past weight 16. The formula below counts **every** weight, separately for marked and pure nuisance differences, at arbitrary dyadic modulus m. It never enumerates m^7 inputs. As a check, with m≥16 the next five weights have these exact counts:
```text
w    all                             pure nuisance
17   42m−84                          0
18   56m²+133m−616                   35m²+91m−322
19   280m²−735m+980                  0
20   525m²−1050m−1680                105m²−210m
21   1890m²−11438m+17984             0
```
The same five formulas also give the m=8 counts. The algorithm applies at m=2 and 4 without extrapolation.

## Counting lifts with a prescribed zero-edge subgraph

In Hardy’s zero-edge representation modulo 2m, write v_i=a+2y_i, a∈{0,1}, y_i mod m. Name the marked vertex i=7. The relation becomes Σ_i w_i y_i=−a, with w_7=−5 and all other w_i=1. Prescribing that an edge vanishes is y_i+y_j=−a. Every input difference has exactly two such lifts; it is pure nuisance iff a=0 and y_7∈{0,m/2}.

Given an arbitrary spanning subgraph H of K8 whose edges are required to vanish, each bipartite component chooses a parameter t on one shore and −a−t on the other. Write A_i,B_i for the shore sums of w and D_i=A_i−B_i. Each nonbipartite component forbids a=1; at a=0 it has one common label in {0,m/2}. Let b be the number of bipartite components, c the number of nonbipartite components. Put
```text
g = gcd(m, all D_i, m/2 if a nonbipartite component has odd total weight).
```
At a=0 the number of lifts is g m^b 2^c/m. The summation homomorphism onto multiples of g has fibers of that size. At a=1, if c=0, use the corresponding fiber size precisely when Σ_i B_i−1 is divisible by gcd(m,all D_i); otherwise zero. To count pure nuisance lifts, pin the component containing vertex 7 to the common label 0 or m/2. Remove that component from the free list and subtract its weighted contribution from the right-hand side. The same gcd fiber test applies. It works for a bipartite root component too because a self-opposite label is constant across both shores.

## Sum over prescribed edges, then invert

Let F_j count lifts over all H having j edges, and similarly F_j^0 for pure nuisance. Then the count of input differences with exactly h zero reads is
```text
(1/2) Σ_(j≥h) (−1)^(j−h) binom(j,h) F_j,
```
with F_j^0 replacing F_j for nuisance. This is the expansion in powers of z of Σ F_j(z−1)^j/2: a difference having e zeros is counted by binom(e,j) in F_j/2.

The finite edge-polynomial calculation uses only connected components, rather than searching all 2^28 graphs:
1. Compute connected labeled graph edge enumerators by subtracting the cases where the component of the least label is proper from (1+z)^binom(n,2).
2. Compute connected bipartite edge enumerators with fixed named shores the same way from (1+z)^(AB), counting the subsets on both shores of the component of the least label. Subtract from the unrestricted connected polynomial, counting each bipartition once by insisting the least label lies on its first shore, to obtain the nonbipartite polynomial.
3. Enumerate the 4140 set partitions of the eight vertices into connected components. On each block choose nonbipartite or a bipartition with the least vertex on its first shore. Multiply the corresponding edge polynomials and weight by the above fiber counts for that selection. There are 41948 nonzero component/decomposition choices. The result gives F_j/F_j^0 for all j.

For m≥16 the gcds from nonzero D_i stabilize because |D_i|≤12; those with all D_i zero are m or m/2. Their tests therefore also stabilize, and each term is polynomial in m. To obtain weights 17–21 only H with at least 7 edges contribute. Such an H has at most four components. If it has four, it has a singleton, forcing a fixed gcd since its weight is odd. Thus the contribution degree is at most 3, including after imposing the pure nuisance pin. Evaluation at m=16,32,64,128 determines the displayed polynomials exactly, not by extrapolation of unproved numerical behavior.

For example the all-difference weight-28 and pure-nuisance weight-28 counts respectively are (86,14) at m=4, (85210,9058) at m=8, and (47185194,2740682) at m=16. At m=2,4,8 the low-weight values reproduce Hardy’s table; the complete totals are m^7 and m^6. This is an exact K8 incidence census rather than a tournament orientation identity or a prime-run estimate.
