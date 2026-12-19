# Four squarely distinguish independent Gaussian pairs from the triple winner ceiling

The [exact three-column quota region](https://github.com/eliottcassidy2000/abstract-structures/blob/070d1b77081e1a505decbc75c2857d34d518e36b/abstract-concepts/pairwise-gaussian-sharp-three-column-rank-quota-polytope.md) has maximum winner probability 1/2. This does not persist once there are four columns: every distinguished winner probability is **at most 31/64**. This is a universal bound, not a claim of sharpness.

Transform all coordinates by Φ; let W be the distinguished uniform and U1,U2,U3 three competitors. All pairs are independent uniforms. Put Ai={Ui<W}, J=∩Ai, δ=1/2−P(J). Then P(Ai\Aj)≤δ since each Ai has probability 1/2 and J lies in every Ai.

For i≠j consider the two events
```
C = {Ui < 1/2 < Uj}
B = {W ≤ 1/2, W ≤ Ui < 1/2}
    union {W > 1/2, 1/2 < Uj ≤ W}.
```
Each has probability 1/4. For B integrate 1/2−w over [0,1/2] and w−1/2 over [1/2,1]. Also C\B consists of Ui<W<Uj, hence P(B\C)=P(C\B)≤δ. In particular for Ei={W≤1/4, W≤Ui<1/2}, every pair Ei,Ej intersects in at most δ.

Each Ei has probability 3/32. Inclusion-exclusion gives P(∪Ei)≥9/32−3δ. The union is contained in {W≤1/4, not J}. This event uses {W≤1/4, not A1}, of mass 7/32, plus at most δ from A1\J. It follows that 9/32−3δ≤7/32+δ, so δ≥1/64. More than three competitors cannot increase the chance of beating the chosen three.

Using m competitors and cutoff a=(m−2)/(2(m−1)) in the same argument gives δ≥(m−2)^2/[8(m−1)(1+binom(m,2))]. One can choose a subset of competitors, so five competitors already give δ≥9/352. These are order-statistic constraints under exact pair laws, not bounds on all coupled height transports. The interesting next step is the optimal four-column ceiling and whether a finite partition already certifies it.
