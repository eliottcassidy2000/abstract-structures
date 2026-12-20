# Three adjacent local square-test windows give a planar Brownian limit

Fix an odd prime p≠3 in the common Haar square-test model. Let K tend to infinity through p^K≡1 mod 3 and set N=(p^K−1)/3. Make three consecutive, disjoint length-N windows using the **same** Haar starting value. On their common normalized digit-variance clock the three centered count martingales converge jointly to a Gaussian Brownian process with covariance matrix
```
   1   −1/2  −1/2
 −1/2    1   −1/2
 −1/2  −1/2    1
```
at time 1, and that matrix times min(s,t) between times s and t. Equivalently one planar Brownian motion is projected onto three unit directions separated by 120 degrees. The coupling uses one common Haar start and does not assert independence of Fermat indices.

## Proof

Let M_i be the three conditional count martingales; write A_i(m) for their predictable quadratic variations through digit m and B_ij(m) for the corresponding cross brackets. All three A_i have exactly the same deterministic expectations because translating X preserves each low-digit filtration. Their common terminal expected digit variance V is of order K by the [active-digit criterion](https://github.com/eliottcassidy2000/math/blob/1fd8d6dc1fd60c2e22592c4c00f9bba2b8e752d9/research/heraclitus-fermat-square-window-gaussian-digit-criterion.md): for p≡1 mod3, the repeated digit is (p−1)/3; for p≡2 mod3 the base-p digits alternate (p−2)/3 and (2p−1)/3, both strictly interior when p≥5. By the [one-window Brownian bracket estimate](https://github.com/eliottcassidy2000/math/blob/e12d1fa299f8872b3a994a34e0bc37e8de851bc3/research/gauss-fermat-local-square-test-brownian-variance-clock.md), A_i(m)/V approaches the common clock uniformly.

The sum S=M_1+M_2+M_3 is the centered martingale of a length-p^K−1 interval. The [full-block-minus-one identity](https://github.com/eliottcassidy2000/abstract-structures/blob/f44482085b750312ba5a2e505fd880dc3e6d207d/abstract-concepts/fermat-local-adjacent-windows-opposite-brownian-clock.md) bounds it pointwise at every depth and bounds its terminal variance. Hence its terminal bracket has expectation O(1). For the remaining index k,
```
A_i+A_j+2 B_ij = ⟨M_i+M_j⟩
               = A_k + ⟨S⟩ − 2⟨S,M_k⟩.
```
The bracket Cauchy–Schwarz inequality bounds the maximum cross error by sqrt(⟨S⟩_end A_k(end))=O_p(sqrt(V)). Dividing by V shows that every rescaled B_ij converges uniformly to −t/2. For each fixed real linear combination of the three paths, the normalized increments are uniformly o(1), and its predictable bracket converges uniformly to the corresponding deterministic linear time. Apply the same scalar martingale invariance principle and Cramér–Wold, with componentwise tightness, to derive the joint limit. If the variance of the combination is zero, it lies on the sum direction, already bounded.

Unlike the two-window limit (B,−B), this limit has two independent underlying degrees of freedom. For four or more windows the bounded-sum argument no longer determines every cross bracket from the equal diagonal clocks, so it does not imply regular-simplex angles.
