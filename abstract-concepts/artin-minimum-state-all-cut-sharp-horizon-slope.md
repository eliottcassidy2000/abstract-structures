# Sharp near-horizon leakage for every minimum-state all-cut clock

Extend [Fermat's r-state rigidity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed484a906481cc306efb6c0bd5d6a18e988c7ef3/sources/fermat-all-cut-minimum-state-cyclic-rigidity-and-report-budget.md). With at most r states on r ports, the shortest exact all-cut horizon is T*=π(r−1). At T*−ε the smallest worst proper-cut modulus is
```
ε/C_r + O_r(ε²),   C_r = 2 sum_{1≤k<r/2} r/M_{r,k} + 2 · 1_{r even},
M_{r,k} = gcd(r,k) sin(π k/r) / sin(π gcd(r,k)/r).
```
In particular C_3=6 and C_4=10. This is an exact first-order constant for the minimum-state restriction, not the unrestricted horizon.

## The active window is the diagonal of the port × state matrix

By Fermat's classification, up to named port permutation the threshold clock is a_ij=(2π/r)((i+j) mod r), with equal weights. Its only zero in port i lies at state −i. Perturb angles and split the perturbations into port means τ_i and mean-zero rows x_ij. The sum constraint gives Σ_i τ_i=−ε and Σ_i x_ij=0 in every state. Positivity at the active zeros is exactly τ_i+x_(i,−i)≥0; all other inequalities have strict slack. Thus there exist admissible means iff
```
A = sum_i x_(i,−i) ≥ ε.
```
Port means multiply each character by a unit and do not change its leakage. The diagonal is therefore the one horizon functional to price.

Write ζ=exp(2πi/r). Let X_ik=Σ_j x_ij ζ^(kj) and U_k be the same transform of the weight perturbations. With the base row phases divided out, a size-k cut has differential g_S=U_k+(i/r)Σ_(i∈S) X_ik. Normalize the maximum modulus of these differentials to one. Pairing conjugate Fourier modes writes A as a sum of independent block objectives. For k<r/2 put Y_i=iX_ik/r; its block is 2 Im Σ_i ζ^(ki)Y_i with Σ_i Y_i=0 and constraints |U_k+Σ_(i∈S)Y_i|≤1 for all k-sets. For even r the middle mode is real: write Z_i=X_(i,r/2)/r, with block objective Σ_i (−1)^i Z_i and constraints |U+iΣ_(i∈S)Z_i|≤1.

## Optimize each block by cyclic averaging

In the ordinary block, replace Y_i by ζ^k Y_(i+1) and U_k by ζ^k U_k (indices mod r). This action preserves the objective and norm-ball constraints, so its cyclic average is sufficient. It forces U_k=0 and Y_i=t ζ^(−ki); choose t pure positive imaginary. Its largest permitted magnitude is 1/M, where M is the maximum modulus of a sum of k members of the r roots ζ^(−ki), counted with multiplicity. These are r/g equally spaced directions, each repeated g=gcd(r,k), and k is a multiple of g. To maximize a projection choose the k largest projections onto the direction of a maximizing sum. In a tie at the ends one can fill one endpoint before the other, since k is a multiple of g; the projection remains maximizing. Thus k/g consecutive distinct roots, each repeated g, attain the best modulus. The geometric sum gives M=M_(r,k). The block contributes 2r/M.

The even middle block uses the corresponding alternating signed cyclic average. It forces U=0 and Z_i=t(−1)^i. The largest absolute sum over r/2 ports is (r/2)|t|, so t=2/r gives block value 2. In both cases the fixed-point block optimizers can be combined: inverse Fourier conjugacy gives real row perturbations with zero column sums and zero row means; each block constraint belongs to a different cut size. This proves the sharp linear coefficient C_r for A.

For an upper construction scale the maximizing differential by ε/C_r and take τ_i=−x_(i,−i). The original zero coordinates stay zero, all other entries and weights remain positive, and the horizon shrinks by exactly ε. Uniform Taylor error is O_r(ε²). For the lower bound take clocks with leakage O_r(ε) (larger orders cannot beat this construction). Compactness of the physical simplex plus the minimum-state rigidity forces proximity to a shortest cyclic law. The linear stability theorem bounds the mean-zero angular and weight perturbations by O_r(ε) after removing port phases; those phases carry no modulus cost. In this branch the active zero inequalities force A≥ε as above. Taylor and the sharp differential bound give ε≤C_r η+O_r(η²), with η the actual leakage. This yields both bounds without any numerical inversion.

## Large port counts

The differential budget satisfies C_r=2r log r+O(r), with an absolute error constant. Indeed for 1≤k<r/2 and g=gcd(r,k)≤k, the k-th term is (2r/k) times (sin(πg/r)/(πg/r))/(sin(πk/r)/(πk/r)). The ratio differs from one by O((k/r)²) uniformly, so the absolute errors sum to O(r). Thus the small-shortening leakage slope is asymptotically 1/(2r log r) as the minimum-state clock grows. This is a statement about the fixed-r derivative as r→∞, not a joint uniform Taylor remainder.
