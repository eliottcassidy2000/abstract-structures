# A polynomial decoder at the full score-conditioned tetrahedral radius

The [score-conditioned distance](https://github.com/eliottcassidy2000/math/commit/83742b7ecd893db9da89e262ffa89ed720fa18c5) is 3n−8 for n≥18 as a worst-case guarantee. The known labeled degrees also allow deterministic polynomial-time decoding all the way to that radius, without a search over tournaments. The key is to guess at most eight corrupt faces at one apex, and then integrate its star by an exact degree identity.

Write A for the true adjacency, d for its known outdegrees, and t_{vij}=A_vi+A_ij+A_jv for the cyclically ordered oriented face value in {1,2,3}. Change the given face orientation as needed by t_reverse=3−t. Fix a vertex v and let b_i=A_vi. For each i≠v,
```
b_i = [ Σ_{j≠v,i} t_{vij} − (n−2) − d_i + d_v ] / n.
```
Indeed t_{vij}=1+b_i+A_ij−b_j. Summing uses Σ_{j≠v} b_j=d_v and Σ_{j≠v,i} A_ij=d_i−1+b_i. Then recover A_ij=t_{vij}−1−b_i+b_j. This means that once one entire apex star of faces is known, no ambiguity and no branching remains, even at the cut clock.

Suppose at most s wrong face symbols and e marked erasures, with 2s+e<3n−8. Count every erased or actually wrong face once. Each is incident to three apexes, so some apex has at most floor(3(s+e)/n)≤8 affected faces. Loop over all v. Force all erasures in its star to be edited, and enumerate up to eight total edits in that star; use the three legal symbols as replacement choices. Skip apexes with too many erasures. For each completed star, integrate using the formula and discard unless all b_i and all adjacency entries are binary and the resulting tournament has degree vector d. Compare its whole oriented face deck to the received unerased symbols and retain it only if at most s disagree. A correct star is in the enumeration. By the distance theorem, two surviving boards would have deck distance ≤2s+e<3n−8, so exactly one survives. The loop has O(n^17) candidates and O(n³) verification per candidate. There is no need to store all candidates. For s-only, the same count gives at most four edits at a good apex, reducing the candidate bound to O(n^9).

This uses the K4 gluing relation indirectly: a full apex already determines the oriented face deck by the tetrahedron identity, whereas the degree vector now chooses the actual potential and hence the board. It reaches the exact guaranteed adversarial radius, not merely the local majority radius. The algorithm is polynomial but not claimed practical at large n.
