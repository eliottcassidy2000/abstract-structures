# Two pentagon transfers give the complete Petersen collar weight polynomial

Use the [matching-based stretch schedule](https://github.com/eliottcassidy2000/abstract-structures/blob/0349dfd3c70bcc3af69a5596fae6e0a756344ef9/research/petersen-perfect-matching-collar-matrix-stretch.md) and its [marked contraction table](https://github.com/eliottcassidy2000/abstract-structures/blob/ac310f1f0d8868846010f0b6d45c9efc250151e2/research/petersen-collar-saturation-perfect-matching-matrix.md). For variables u,v marking C1 (selected matching edges) and C2 (vertices using two nonmatching edges), the exact enumerator, including zero, is
```
Z(u,v) = (1+v^5)^2 + 10u^2 v(1+v)(1+v^3) + 5u^4(1+v)^2.
```
In particular the 63 nonzero words have a closed integer weight spectrum at every depth; no search over collar rules is needed to compute this schedule's spectrum.

Put Petersen in the usual outer-pentagon, inner-pentagram chart, with the five spokes as the chosen matching. Both shores are five-cycles, and their respective adjacency graphs on the five common labels are complements. Fix the selected spoke subset S. Boundary requires S to be even, and on each pentagon the internal edge set with boundary S is unique up to adding the full pentagon. If their lengths are L and L', the total weights are C1=|S|, C2=L+L'−|S|.

- S empty: each pentagon is empty or full; the contribution is (1+v^5)^2.
- |S|=2: the two marks are adjacent on one pentagon and at distance two on the other. The arc-length lists are (1,4) and (2,3), so after subtracting |S| the four C2 values are 1,2,4,5, independently of the named pair. There are ten choices of S.
- |S|=4: on either pentagon the path left after deleting the unmarked label has a matching of two edges. Its complement has three. Thus the four C2 values are 0,1,1,2, and there are five choices of S.

This is a marked matrix contraction: multiply the two pentagon responses at the **same** spoke subset before summing. Independently forgetting the labels could align adjacent pairs with adjacent pairs and give the wrong length polynomial. To extract the depth-r output weight write A=4·3^(r−1); substitute u=t^(2A), v=t^(A−1), since W_r=A(2C1+C2)−C2. The zero-C2 sector gives one zero word and the five nonzero tight words, each of original length eight. This is the weight spectrum of the specified matching schedule, not of all linear sections.
