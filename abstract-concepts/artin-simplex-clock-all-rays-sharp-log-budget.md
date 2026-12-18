# Sharp all-ray log budget for the Artin simplex clock

Extend the [two-marginal multiscale budget](https://github.com/eliottcassidy2000/math/blob/0cde797014ea2bb82bda2ce4c2c78d035f30bc01/research/integer-valued-triangle-artin-multiscale-gap-budget.md). The [radial-band atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/radial-band-filter/README.md) distinguishes rejection of bands from naming individual spectral points. Here the missing radial test is the *sum-port ray*. Assume a positive joint law on X,Y≥0 and X+Y≤N. A cubic test uniform on spectra in [−R,R] has to cover (v,0),(0,v),(v,v) for |v|≤2R, since each is realized by a repeated spectral point. The last ray reads X+Y and, up to a unimodular coefficient, **the slack Z=N−X−Y**.

## Sharp integrated obstruction, with correlation allowed

For disjoint dyadic bands [δ_i,2δ_i], if the absolute multiplier on each of those three rays is ≤exp(−b_i) there, then

    sum_i b_i/δ_i ≤ π min(E X,E Y,E Z) ≤ π N/3.

Apply the one-sided Poisson log inequality of the cited source to X,Y,Z separately. The sum of their means is N, and integrating over both signs gives each b_i/δ_i. This sharpens the marginal-only πN/2; it is a bound on requested rejection, not a claim that πN/3 is the exact minimax coefficient for an arbitrary prescribed collection of finite bands.

More generally, let q≥3 time coordinates be nonnegative and sum to N. Quotient frequencies by the common constant vector (which changes only the phase). If the unit coordinate rays all have the demanded rejection, the integrated bound is πN/q.

The constant πN/q is sharp for the minimum of the individual **full integrated** charges. Choose uniformly a vertex Ne_j of the simplex. Each coordinate has characteristic function (q−1+e^(iNv))/q. Expanding its log gives an absolutely integrable series after division by v²:
    
    −log |(q−1+e^(iNv))/q|
      = sum_(k≥1) (−1)^(k+1)(1−cos(kNv))/(k(q−1)^k).

Indeed integrating the absolute terms is bounded by πN times a geometric series, since the cosine integral with divisor v² is πkN. The signed geometric sum is 1/q. Each coordinate therefore spends exactly πN/q. The same equality holds for any finite convolution of such independent vertex clocks whose step lengths sum to N. For the cubic clock, independence of X and Y cannot saturate all three: if both marginal charges are πN/3 then their independent sum has charge 2πN/3, whereas the slack inequality forbids that. The sharp integrated example is correlated. It also has spectral revivals, so it does not on its own give the uniform interval design.

## A single-mesh design for all directions

On one step of length (K−1)/M, choose an unordered edge of the q-vertex simplex uniformly, place the time at its lattice edge points j=0,...,K−1 uniformly, and use zero time at other vertices. For frequency u write D=max(u)−min(u). If D≥δ and all differences are ≤Ω, take M≥Ω and K=ceil(4πM/δ), with M a positive integer and M≥1. On any edge whose frequency gap ≥δ/2 the Dirichlet multiplier has modulus at most 1/2: its denominator is K|sin((u_a−u_b)/(2M))|≥Kδ/(2πM)≥2. Every other edge contributes at most one. There are at least q−1 good edges: the two extremizers form one, and every other vertex joins at least one extremizer with gap at least D/2. Averaging edges gives an all-direction multiplier at most 1−1/q.

Convolve steps for multiple scales, allotting at most Nw_i total length to band i, with sum w_i≤1. Then D in [δ_i,2δ_i] has leakage at most (1−1/q)^(floor(Nw_i M/(K_i−1))), or an exponent of order Nw_iδ_i/q up to the one-step rounding prefactor. In the cubic application keep X,Y and the sum X+Y on the same mesh; Z consumes the remaining time, not an extra physical address dimension. This is a clock lemma, not an Artin, GRH, prime-gap, or absolute-shtuka proof.

## Three earlier structures that suggest exact tests

- [Mixed triangle refinement](https://github.com/eliottcassidy2000/math/blob/52b29e99832891ae88fd29391f8cafe449247a8a/05-knowledge/results/mixed_triangle_refinement_20261004.md): the pair of parent labels must survive a common refinement. Here the two input rays alone do not determine a sum-port guarantee: the legal correlated clock supported on (t,N−t) has X+Y constant even if both marginals reject a band.
- [Rank-two Borsuk midpoint overlap](https://github.com/eliottcassidy2000/math/blob/52b29e99832891ae88fd29391f8cafe449247a8a/05-knowledge/results/riemann_borsuk_rank_two_midpoint_overlap_cutoff_20261211.md): accounting for the exact common barycentric weight changes the certified threshold. Here the missing barycentric slack improves the factor from one half to one third.
- [Exceptional Bernoulli boundary](https://github.com/eliottcassidy2000/math/blob/52b29e99832891ae88fd29391f8cafe449247a8a/05-knowledge/results/bernoulli_boundary_20260925.md): the precise endpoint/symmetric-bulk distinction suggests checking where the log budget is spent. The vertex clock attains the entire integrated endpoint charge but revives at multiples of 2π/N, a direct falsifier of uniform interval suppression.

## Replay

```js
function re(q,K,M,u) {
 let x=0,y=0;
 for(let a=0;a<q;a++)for(let b=a+1;b<q;b++)for(let j=0;j<K;j++){
  const t=(u[a]*j+u[b]*(K-1-j))/M;x+=Math.cos(t);y+=Math.sin(t);
 }
 return Math.hypot(x,y)/(K*q*(q-1)/2);
}
let state=60013,draw=()=> ((state=(1664525*state+1013904223)>>>0)/2**32);
let checks=0;
for(let q=3;q<=8;q++)for(const d of [0.25,0.75,1.5]){
 const M=8,K=Math.ceil(4*Math.PI*M/d);
 for(let i=0;i<200;i++){
  const D=d+(2-d)*draw(),u=Array.from({length:q},()=>D*draw());u[0]=0;u[1]=D;
  if(re(q,K,M,u)>1-1/q+1e-10)throw Error("edge clock");checks++;
 }
 let sum=0;for(let j=1;j<=80;j++)sum+=(-1)**(j+1)/(q-1)**j;
 if(Math.abs(sum-1/q)>1e-12)throw Error("vertex log moment");
}
console.log({checks});
```
