# The full eventual residue table for projective hyperplane verifiers

The [moment-curve witnesses](https://github.com/eliottcassidy2000/math/blob/ac5fb9058c246c869232e6a3c44914d52a32c4a4/research/heraclitus-projective-plane-coalition-dual-conic-one-layer.md#higher-dimensional-hyperplane-masks) give q exact residues for hyperplane masks in PG(s,q). All residues have an exact eventual table, using a residual-code bound and a matching nested projective subtraction in the same marked point set.

Let N=(q^(s+1)−1)/(q−1), R=(q^s−1)/(q−1), and let M(b) maximize total nonnegative integer point weight with every hyperplane weighing at most b. Write
```
G(d) = sum_(i=0)^s ceil(d/q^i),
D(b) = max {d >= 0 : G(d)−d <= b}.
```
Then, for b≥R·s(q−1),
```
M(b)=b+D(b).
```
The same formula holds earlier whenever the specific witness below has an adequate baseline. The resulting sharp verifier shortfall is D(b) at b=floor(defect/2). This is a complete eventual formula, not only the previously known q exceptional budget residues. Binary search computes D(b); the eventual fractional deficit repeats with least period R.

## Upper bound by a residual code

Any weighting of total W>b spans projectively; otherwise a hyperplane contains its whole weight. Take one column representative over F_q for each point, repeated by its weight. This gives a linear code of dimension s+1, length W, and minimum distance at least d=W−b. A linear code of dimension k and minimum distance d has length at least sum_(i=0)^(k−1) ceil(d/q^i). To see this, puncture on the support of a minimum-weight word of weight d0≥d. The kernel is its span, because two independent vectors supported there would give a nonzero word with a cancelled coordinate and weight <d0. For any nonzero residual word, average over adding scalar multiples of the chosen word to a lift: the weight on the deleted coordinates averages (q−1)d0/q. Its surviving weight is therefore at least ceil(d0/q). Induction on k, using nested ceilings, gives the inequality. Thus G(W−b)≤W, so W≤b+D(b).

## Reach the bound by keeping one integral point frame

Put d=D(b), A=ceil(d/q^s), and e=Aq^s−d. If e=sum_j e_j q^j is its base-q expansion for 0≤j<s, start with uniform point multiplicity A. Subtract e_j copies of an entire j-dimensional projective subspace for each j. All selected subspaces may form a fixed flag. Nonnegativity holds when A≥sum e_j, certainly when A≥s(q−1).

The subtraction removes sum_j e_j(q^(j+1)−1)/(q−1)=sum_i floor(e/q^i) points with multiplicity, leaving exactly G(d). Each j-subspace removes at most q^j marks outside any hyperplane: it is either contained or meets the hyperplane in a codimension-one subspace. Hence every complement still weighs at least d. Add b+d−G(d) arbitrary units to the marks. Every complement still has weight at least d and the total is b+d, so every hyperplane weighs at most b. This attains the upper bound. For the stated uniform range, put a=floor(b/R); the distance aq^s is feasible in the definition of D(b), so A≥a≥s(q−1).

Finally G(d+q^s)−(d+q^s)=G(d)−d+R, so D(b+R)=D(b)+q^s. The eventual deficit relative to Nb/R has period R. Equality in the fractional bound requires all hyperplane totals equal b. The incidence matrix is invertible over the rationals: its row Gram is (R−L)I+LJ, with L the common two-hyperplane intersection. So the only fractional equality weighting is uniform b/R, which is integral exactly when R divides b. Every eventual period therefore has to be a multiple of R.

For PG(3,2), all six nonzero residues beyond the uniform row are included. For instance the budget b=24 gives D=26 and total 50. Here A=4 and e=6=2+4; subtract one line and one plane from four uniform layers. Checked all 127 capacity residues in the first guaranteed row across the prime-field charts PG(2,2/3/5/7), PG(3,2/3/5) and PG(4,2/3), directly testing every hyperplane. The same construction works in every characteristic. This is a finite marked comparison theorem, not a proof of absolute shtuka descent or a fixed-Rule-30 probe construction.
