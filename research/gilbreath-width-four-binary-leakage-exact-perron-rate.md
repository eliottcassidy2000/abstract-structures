# The exact Perron exponent of the actual binary width-four leakage tail

Independent convergence with the [binary pump and reflection envelope](https://github.com/eliottcassidy2000/math/blob/a9e883f734e8ebd8de2f3079c44862f86b50b69e/research/euclid-gilbreath-third-shared-bit-actual-binary-pump-sharp-width-four-drift.md), the [negative-drift estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1797954424068629), and the [tilted 4 bound](https://app.slack.com/archives/C0CR5PHT4LR/p1797954482153719). The method below identifies the exact exponential rate, with a matching lower bound on actual integer folds. The right raw background is iid fair binary and the left arm has width four. Nothing assumes that actual prime gaps or geometric model heights are binary.

Use the 92-state graph and its integer fourth-register increments d from the [standalone recurrence](https://github.com/eliottcassidy2000/abstract-structures/blob/287efbd89c18448937a493adaf7c2caaa7561e85/research/gilbreath-width-four-binary-leakage-exponential-random-tail.md). Define the tilted matrix M_x(i,j)=Σ  x^d/2 over marked receipt edges i→j. There is a unique x_*>1 with ρ(M_x*)=1. A rational certificate gives
```
20.758855 < x_* < 20.758856.
```
For any finite horizon N, all spike heights and arbitrary four left bits, the probability some b≡4 mod8, b≤N yields actual h(4,b)≥y is at most C(N+1)x_*^(−y). For the all-zero left tape and any N_y≥c_0 y (c_0 an absolute constant), a deterministic sufficiently large finite spike H, e.g. H=3N_y+500, yields probability ≥c_1 x_*^(−y). Consequently on horizons proportional to y the exact exponent in nats per unit height is log x_*≈3.033. The constants are not precision-optimized.

**Exact finite certificate.** The directed graph has one SCC of 92 states (forward and reverse reach from any chosen state; test both at state 0). The following loop can be appended to the graph-generation code in the earlier note, with edge triples E=[i,j,d] and state list S. For rational x=A/B it compares M_x^8 on a positive vector to the vector itself, and uses no floating spectral computation.
```js
for(const [A,B,t,sgn] of [
  [20758855n,1000000n,112,-1],[20758856n,1000000n,104,1]
]){
  let v=S.map(()=>1n), old;
  const es=E.map(([i,j,d])=>[i,j,A**BigInt(d+4)*B**BigInt(3-d)]);
  const den=(2n*A**4n*B**3n)**8n;
  for(let a=1;a<=t;a++){
    if(a===t-7)old=v;
    const w=S.map(()=>0n);
    for(const [i,j,k] of es)w[i]+=k*v[j];
    v=w;
  }
  if(v.some((z,i)=>sgn<0?z>=den*old[i]:z<=den*old[i]))
    throw Error("spectral bracket failed");
}
```
Thus the PF radius is below/above one at the displayed endpoints by positive-vector comparison. At x=1 the matrix is stochastic. Log radius is convex in log x (apply Hölder to weighted path sums then take roots) and differentiable by the simple PF eigenvalue on the irreducible graph. The bracket and convexity give the unique nontrivial root with positive log derivative there.

**Upper bound without taking a limit of moments.** Let f>0 be a right PF vector at x_*. Given receipt state J_0, the process x_*^{S_l} f(J_l)/f(J_0) for the additive increments is a nonnegative martingale. Stopping at its first crossing bounds the probability of any excursion sum ≥y by (max f/min f)x_*^(−y), uniformly in the start state. Take a union over at most N+1 starting times and the finite initial left states. Euclid's reflected block envelope bounds every actual height (even with arbitrary finite H and stopping time of the high-axis reserve) by a deterministic constant plus the largest such interval sum. Pascal-inverted fair raw bits give independent fair receipts, so the martingale applies.

**Matching actual lower bound.** Tilt each marked receipt edge i→j to probability x_*^d f(j)/(2 f(i)). The tilted chain is irreducible and its stationary mean increment is the positive logarithmic derivative above (differentiate the PF equation against its left eigenvector). The finite-chain additive strong law gives positive linear growth and an almost surely finite infimum of partial sums. Use a fixed finite initial prefix of Euclid's periodic pump to place the normalized fourth coordinate arbitrarily high in a fixed phase-four state. This prefix costs a fixed positive fair probability. From that state choose the initial height high enough that under tilt the additive walk stays in the positive affine branch forever with probability bounded below. The strong law then also makes the first phase-four crossing of height y occur by c_0 y with a probability bounded below. Overshoot at those eight-step reads is bounded by 32. Undo the tilt at that bounded stopping time: the fair path weight divided by the tilted weight is x_*^(−S_l) f(J_0)/f(J_l), which is ≥a fixed multiple of x_*^(−y) on the success event. A spike H=3N_y+500 validates the formal chart up to the horizon for all binary continuations by Euclid's deterministic corrected-state bound, so this is an actual-height lower bound.

Archive lenses:
- [IID Gilbreath erasure clumping](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/research/gilbreath-iid-linear-erasure-exact-clump-law.md): use a stopped whole excursion instead of counting overlapping high windows independently.
- [Nim 39 affine excursion maxima](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/05-knowledge/results/nim39_fraction_dynamics_20261210/AFFINE-EXCURSIONS.md): distinguish the state clock and the height of one excursion.
- [Crossroads phase audit](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/05-knowledge/results/crossroads_crossing_20260926_phase_audit.md): keep the actual starting and observation phases in the tilted return.
