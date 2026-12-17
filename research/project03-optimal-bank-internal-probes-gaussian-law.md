# A Gaussian law for the internal probes in uniformly optimal banks

The [exact bank counts](https://github.com/eliottcassidy2000/abstract-structures/blob/938f1ca09cc23d7c0051abb71800e5f17b3b960f/research/project03-quantitative-optimal-bank-count-odd-primes-from-five.md) and [laminar growth constant](https://github.com/eliottcassidy2000/abstract-structures/blob/421e2e6b0758533cdb6609c6c724d04b35939b34/research/project03-optimal-laminar-bank-entropy.md) give the cardinality of the shortest banks. A uniformly random shortest bank also has an exact **internal pure-probe law**. Count pure binary ancestor masks strictly above the panel leaves, including a top branch mask if it is selected. In a branch with m=2^r panels, the number K of such masks has
```
E K = μ m − A₀ + O(1/m),       Var K ∼ σ² m,
(K−E K)/sqrt(m) → Normal(0,σ²),
```
with A₀=1 for an unprotected open branch and A₀=0 for a covered protected branch. Put
```
a_s = s(2s−1) sum_(j≥1) 1/[(2^j s−1)(2^(j+1) s−1)]    (s dyadic),
μ = a_1,
σ² = sum_(s=2,4,8,...) (1−a_s)/[(2s−1)^2(s−1)] > 0.
```
In the whole projective bank the three independent branch laws add. For q≥5 all three are open; for q=3 there are two open branches and one protected, even after randomizing the position of the protector. Thus the total has variance asymptotic to 3σ²m and the same normal limit with the corresponding scaling. This counts selected internal pure probes, not all reads (whose total size is fixed).

## Exact branch process

Use the [open and covered recurrences](https://github.com/eliottcassidy2000/abstract-structures/blob/780fd506b1012c10dc36044844e630ff223ad8ff/research/project03-ternary-one-error-optimum-complete-bank-classification.md): A_(2h)=2 A_h B_h and B_(2h)=B_h²+2A_hB_h, with B_h/A_h=2−1/h. At a node of size s=2h, an open branch never selects its root and gives one open and one covered child. A covered branch selects its root with probability `p_s=s/(2s−1)` and then gives one open and one covered child; otherwise it gives two covered children. The subbranches, conditional on their types, are independent uniform choices. These probabilities do not depend on the selected mixed-cell decoration because the number of mixed decorations is independent of the pure laminar choices.

Let A be the number of open nodes at a level of size-s subtrees, and let N_s=m/s be the number of such nodes. At the next level the count is
```
A' = A + Z,    Z | A ∼ Bin(N_s−A,p_s).
```
The variable Z also counts the selected roots at this level. Thus K is the final number of open leaves minus A₀. The fraction recursion has coefficient `(1−p_s)/2=(s−1)/(2(2s−1))`. Its products telescope. At any fixed subtree size s the limiting open fraction is a_s above; at the leaves the exact expectation of the open count is
```
m sum_(j=1)^r 1/[(2^j−1)(2^(j+1)−1)] + A₀/(2m−1).
```
This also proves exactly that a covered branch uses `1−1/(2m−1)` more internal probes in expectation than an open branch, despite costing just one extra total pure mask.

## Variance and normal approximation

The conditional innovation at size s is `ε_s=Z−p_s(N_s−A)`; it has conditional variance p_s(1−p_s)(N_s−A). Its coefficient at the final leaf count is `1/(s−1)`: the later multipliers `1−p_u=(u−1)/(2u−1)` telescope over u=s/2,…,2. The innovations are orthogonal because they have conditional mean zero in level order. Hence the exact variance divided by m is the sum of `(1−E[A]/N_s)/[(2s−1)^2(s−1)]` over s=m,m/2,…,2. Domination and the formula for a_s give σ². The term at s=2 is positive.

For a direct central limit argument, cut at a fixed dyadic subtree size S≥2. The variance recursion above gives Var(A)≤N_S at the cut (induct using (1−p_s)²≤1/4 and conditional variance≤N_s/4). The proportions of the two types therefore converge in probability to a_S and 1−a_S. Conditional on the types, the m/S finite subtrees are independent. Each is bounded by S and has one of two fixed laws. Taylor expansion of their centered characteristic functions at scale 1/sqrt(m) gives the Gaussian with variance `Σ_(s≤S) (1−a_s)/[(2s−1)^2(s−1)]`. The conditional mean fluctuation has variance at most `m/[S(2S−1)^2]` because the propagation multiplier from the cut to the leaves is 1/(2S−1). Now let S tend to infinity; the omitted fluctuation tends to zero in L² after scaling. This gives the claimed CLT without assuming independence of the unconditioned rows.

The branch process connects the [weighted Pascal boundary law](https://github.com/eliottcassidy2000/math/blob/cafe6b27ed805e7643ed8ad830a5a154ec12a6fe/research/gilbreath-pascal-moving-order-gaussian-crossover.md), the [first-order gluing ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md), and the [pairing clock with named partner information](https://github.com/eliottcassidy2000/math/blob/e518e2d3695a0e7a28d5a9e6c66d6a6e14f8a660/research/lonely-runner-fixed-sixteenth-physical-primitive-bank-no-unit-minor.md): the local alternatives are independent only after keeping the open/covered state. This is a probability law over finite optimal physical banks, not a probability assumption on an actual arithmetic rotation.
