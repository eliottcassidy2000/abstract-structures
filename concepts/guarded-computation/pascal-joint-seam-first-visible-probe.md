# A Pascal seam first appears at a joint-probe threshold

Extend the [single omitted read and pair seam result](https://github.com/eliottcassidy2000/math/commit/f31089dc49498581517e09c50f9494dc08ee9de8). In one prime-field fan with t uniform private coefficients and a specified parent z, take s distinct omitted targets and r distinct evidence-bearing siblings. Assume 1≤s≤t+1; evidence on siblings is independent unary weighting.

* If r+s≤t, the entire target tuple is uniformly distributed and independent of z even after the sibling evidence.
* At the first boundary r+s=t+1, each nontrivial parent Fourier mode is visible in the full tuple exactly when the corresponding Fourier coefficients of **all** r sibling likelihoods are nonzero. Every proper subtuple remains uniform and blind. Positive nonconstant evidence can transmit all p−1 modes simultaneously. If a needed coefficient is zero, the corresponding mode is lost, notwithstanding that the number of siblings has reached the threshold.

## Exact formula

Choose the r+s evaluation labels b_i, and put λ_i=1/∏_(j≠i)(b_i−b_j). These nonzero weights extract the top interpolation coefficient: Σ λ_i X_i=z. Conditional on z, the chosen evaluations are uniform on precisely that hyperplane, by Vandermonde and the uniform private coefficients. With fewer than t+1 labels all the named evaluations are jointly uniform conditional on z, proving the first claim (and uniformity for each proper target subtuple). At the boundary normalize each evidence likelihood separately to a probability law for a variable Y_i. The observed siblings really have those independent laws conditional on z, since their number r≤t. Given those values the targets are uniform on the hyperplane with weighted sum z−Σ_E λ_i Y_i. In particular with χ_k(x)=exp(2πikx/p),
```
E[χ_k(Σ_T λ_i X_i) | z, evidence]
   = χ_k(z) ∏_(i∈E) E[χ_k(−λ_i Y_i)].
```
All the information is in the weighted target sum; on each of its fibers the rest of the tuple is uniform. This is an equality of conditional laws, not just a correlation inequality. Evidence proportional to 1+ε·1_(x=0) gives every nontrivial Fourier coefficient nonzero, with strictly positive weights.

For a concrete three-way example over F3 take t=2 with all three children omitted. Then Σ λ_i X_i=z and all λ_i are the same nonzero scalar. A positive nonuniform parent law gives a full three-way interaction: no pair and no singleton distinguishes it from the completely uniform law. With one soft sibling, the two remaining children can detect the parent together but never individually; with two suitably chosen siblings the single remaining child can detect it. The interpolation relation is the odd-field replacement for keeping the two marked comparisons around a four-vertex XOR gate.


[Coherent multi-scale evidence threshold](https://github.com/eliottcassidy2000/math/commit/807a3d1bebe67832dacc4bfb19c61ac9aaaaaa2a) fixes one marked legal word across all fans. Likelihoods proportional to 1+λ·1_{x=marked} remain in this one-scalar family, and a parent activates iff at least t+1 children activate. Over three degree-one ternary levels, exactly eight of 27 leaves are necessary, in 2187 optimal arrangements. With homogeneous soft excess likelihood L, the same ternary map has its unstable fixed point and multiplier at √3. This phase transition is for coherent evidence, not typical independent noisy observations.

Outside the coherent cone, three incompatible equally strong ternary degree-one child marks can erase the parent completely: their pair fits point to three distinct parent values and every extra bump cancels after normalization.
