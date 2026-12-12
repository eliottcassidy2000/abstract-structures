# The carousel maximizes the four-cycle fluctuation of a regular fan

Let T be a regular tournament on n=2m+1 vertices. The [fan variance formula](regular-fan-variance-doubly-regular.md) says that the variance is a fixed positive multiple of the old squared pair defect E=Σ_(i<j)(d_ij−(m+1)/2)². This energy has a sharp *upper* bound as well: E≤ n m(m²−1)/12. It is attained precisely when every out-neighborhood is transitive; equivalently, in this regular setting, precisely by the cyclic carousel up to relabeling.

For each old arc i→j, d_ij=m−d_(Out(i))^+(j), since the common out-neighbors are exactly j's out-neighbors inside Out(i). Therefore, summing every pair once by its arc orientation,
```
E = Σ_i Σ_(j ∈ Out(i)) (d_(Out(i))^+(j) − (m−1)/2)².
```
In any m-vertex tournament U, the sum on the right equals m(m²−1)/12−2C3(U). Indeed the outdegree sum is fixed, the sum of binomials of degree two counts the transitive triples, and for a transitive U the score list is 0,…,m−1. We have the exact identity
```
E = n m(m²−1)/12 − 2 Σ_i C3(Out(i)).
```
Thus the deficit from maximum is twice the number of induced configurations consisting of a source over a directed triangle. This is a four-motif constraint, not an asymptotic smoothness assumption.

For completeness, the regular equality case is rigid. If every out-neighborhood is transitive, the analogous statement holds for in-neighborhoods: the source-over-triangle and sink-over-triangle counts agree in regular tournaments. Indeed for each arc i→j, the number of common in-neighbors equals the number of common out-neighbors by equality of i's and j's degrees. Add the equal squared-score formulas for the in- and out-neighborhoods, or use this equality in the preceding pair-energy calculation to equate their triangle totals.

Now pick a vertex v and list its m out-neighbors a_1,…,a_m and m in-neighbors b_1,…,b_m in transitive order. The number of b-neighbors beaten by a_i is i. The number of a-neighbors beaten by b_j is j−1. Write the m×m contact matrix M_ij=1 if a_i→b_j: its row sums are 1,…,m and its column sums are m,m−1,…,1. These margins force M_ij=1 precisely for j≤i: the first column is full and the first row is then accounted for; remove both and induct. The resulting circular order v,a_1,…,a_m,b_1,…,b_m has every vertex beating exactly its next m successors, which is the carousel. In particular equality is attained at every odd n, not just on a subsequence.

Consequently the same small growth experiment has two natural extremes: the doubly regular boards have no variance at all, while the carousel has the sharp maximum. The normalized maximum grows on the n⁴ scale, whereas the elementary nonzero lower bound at order 1 mod 4 is on the n² scale. This establishes neither a classification of intermediate values nor a limit law for an arbitrary sequence of regular tournaments.
