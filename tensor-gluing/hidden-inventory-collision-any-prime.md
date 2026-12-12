# An equal-middle collision at every prime

The [binary 28-port collision](hidden-inventory-collision-28.md) comes from a family indexed by p³−1. Fix a prime p. Count cycles of lengths 1,p,p² by (x,y,z), with y,z positive. Let M=x+y+z and N=x+py+p²z. The [same cutoff law](https://github.com/eliottcassidy2000/math/commit/88bf9cc9de6400a4ef86a4b2a0355b34cdf238b3) gives two scalars determining all hidden additive groups, at every precision and every power:
```
C = zM
D = (y+z)M + (p−1)z(y+z).
``
The first hidden power at precision one is (Z/p)^D. At every higher precision it is (Z/p²)^C ⊕ (Z/p)^(D−C). At precision one the second power is (Z/p)^C, since only the 0→1→2 path survives. All later powers and all second powers at higher precision vanish. The factor p−1 counts the first nontrivial cutoff coordinates. This compares isolated additive groups, not labeled transition maps.

**Classification with y fixed.** Suppose two inventories have equal y, equal N and different final coordinates z,w. Then the entire hidden group profiles agree exactly when
```
z+w = p y,       N = (p³−1)y.
```
Both sides must also be feasible: z,w>0 and x=N−py−p²z, x′=N−py−p²w nonnegative. To prove the classification, M=N−(p−1)y−(p²−1)z, so equality of C and z≠w gives N−(p−1)y=(p²−1)(z+w). Subtract C from D and compare: after dividing out z−w, the condition is −(p²−1)y+(p−1)(y+z+w)=0. This is z+w=py. Substituting into the C equality gives the result, and the algebra is reversible.

For p=2, feasibility first permits y=4 and gives 28. For every odd p, y=1 already works: choose z,w=(p−1)/2,(p+1)/2. The smaller fixed-port inventory is (p³−p²)/2−p−1, nonnegative for p≥3. Thus the first *equal-middle* size at each odd prime is p³−1. In particular the ternary example has 26 ports:
```
(14 fixed, one 3-cycle, one 9-cycle)
( 5 fixed, one 3-cycle, two 9-cycles).
```
Both give C=16 and D=36. Adding one fixed test port already distinguishes them at precision one, because the mixed increment counts respectively 2 or 3 nonfixed cycles. No minimality among different-middle banks or larger allowable depths is asserted for odd p.

This gives a concrete occurrence of the Mersenne-like shape p³−1 forced by combining a quadratic hidden group invariant with the linear total number of ports, independent of prime production.
