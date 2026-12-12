# A closed minimum for the four-orbit heat lattice

Use the [four-orbit parity decomposition](four-orbit-gaussian-gluing.md). Write P=p^E2 and choose a Gaussian generator g=u+iv of the ideal carrying characters 1 and 3. The least positive folded imbalance is exactly the minimum of
```
2P,
|u|+|v|,
[max(P,|u−v|)+max(P,|u+v|)]/2.
```
No shortest-vector search or independent character minimization is required. The three options are the real rail, the even Gaussian rail, and the parity-coupled rail.

**Even rail.** The least L1 norm of a nonzero Gaussian multiple of g is |u|+|v|. Multiplication by a Gaussian unit preserves it, whereas any nonunit multiplier has Euclidean length at least sqrt(2). Its product with g therefore has L1 norm at least sqrt(2)|g|≥|u|+|v|.

**Odd rail.** The ideal has odd norm, so g is a unit modulo 2 in Z[i] and has coordinates of opposite parity. The odd/odd vectors in the ideal are exactly g(1+i)t, where t has odd norm. Unit choices of t give coordinates u−v,u+v, up to a rotation. Any nonunit choice of odd norm has norm at least five. Its product has largest absolute coordinate at least sqrt(5)|g| and L1 norm at least sqrt(10)|g|. Both exceed the corresponding values for g(1+i). For a pair of absolute coordinates a≥b, the cost before dividing by two is max(2P,P+a,a+b). Thus increasing both the maximum and the sum cannot improve the cost. The unit choice is optimal.

**The first conductor, 73.** Here h=18 and 73=8²+3². Through moment 18 all character exponents are zero, and the minimum is 1. At moments 19–36 they are (1,0,0) and the minimum is 2. At moments 37–54 they are (1,1,0) and the minimum is 11, attained by the Gaussian rail from 8+3i. At moments 55–90 they are (1,1,1), and the minimum is 73. These are results for normalized folded imbalance, not the least visible mass of the full physical lift.
