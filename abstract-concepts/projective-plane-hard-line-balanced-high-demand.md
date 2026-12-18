# Several hard collinear points: a sharp high-demand divisibility case

Extend the [two-hard-point grid theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/968fae92f1c086ad7be65a0900cf5289fcd66484/abstract-concepts/projective-plane-two-hard-point-affine-row-multicover.md). In a projective plane of order q, choose k≥2 hard points on one line L. Their demand is h, the ordinary demand is b on every remaining point, and lines may repeat. If k divides b and h≥b+q b/k, the exact optimum is
```
h + qb(1−1/k).
```
All hard points are covered by a common line, but the off-line demand still charges the different parallel directions separately.

For any bank let w be multiplicity on L and x_i the total of the q non-L lines through hard point i. Lines counted by different x_i are disjoint as inventories. Write S for the total non-L stock, including all other lines. Every off-L point needs b incidents. Each non-L line meets exactly q of the q² off-L points, so S≥qb. Moreover x_i≥h−w for each i, giving S≥k(h−w). Hence the full size w+S is at least
```
w + max(qb, k(h−w)).
```
The two affine branches have slopes 1 and 1−k, and meet at w=h−qb/k. Thus the lower bound is h+qb−qb/k, even if that meeting w is negative.

For a construction, take b/k copies of every non-L line through every hard point. Every affine point meets one such line from each pencil and gets exactly b. Those lines give each hard point q b/k, so add w=h−q b/k copies of L. This has the advertised size and satisfies every ordinary point on L provided **h≥b+q b/k**. This is the sufficient condition used in the theorem. If k=q+1 and hence every point of L is hard, there is no ordinary demand on L, so the same construction works whenever h≥q b/k.

The use of a common line is exact: each added affine line may participate in at most one of the hard-point directions. This bound remains valid for arbitrary transversal lines as it used only total affine incidence. For k=2 and even b it matches the sharper two-point formula. Odd b at k=2 shows why divisibility matters; this note does not settle the nondivisible multi-direction case.
