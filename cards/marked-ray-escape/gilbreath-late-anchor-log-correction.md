# The late-bank cubic constant is stationary to first order in 1/log

This refines the [complete-mixability construction](https://github.com/eliottcassidy2000/math/blob/9769ec272a53f96701b60414a831608c72db806f/research/gilbreath_late_anchor_exact_cubic_constant_complete_mixability_20261214.md), in the same all-factor strictly pre-corridor bank, with a fixed excluded wheel and at most one eligible prime above sqrt(P). Write x=P^(1/3), L=log x and m for the eligible prime count. The optimum anchor count is

    m/2 − π(x)·[0.42071718617… + 0.06521364160…/L² + O(L^−3)].

In particular the 1/L correction vanishes *when normalized by π(x)*. This expansion is for the universal all-factor late bank, not for distinct incidence codes, not for furnished-mark advice, and not for the hot positions of the actual prime fold.

## Exact density and the deformation

Use normalized size v=p/x and smooth prime density dμ_L=dv/(1+log(v)/L) on [δ,4], δ=L^−4. The classical [prime number theorem with error](https://www.persee.fr/doc/marb_0770-8459_1899_num_59_1_2449) puts the interval-count discrepancy, uniformly on this interval and after normalization by x/L, at O(L exp(−c√L)); omitted primes below δx are O(L^−4 x/L). The bounded-variation clipped dual therefore differs from its integral by O(L^−4 x/L). A fixed excluded wheel changes finitely many counts.

For a>0 near a₀=.716375…, set s=e^(−2a), t=e^a and use deficit w*=1/2 at v≤s, (a−log v)/(6a) at s<v<t, 0 above t. Put D(a,L)=∫w*dμ_L. As in the old proof, anchor weight 1/2−w* sums to at most one over any feasible anchor for sufficiently large P (at most three factors have positive weight). Thus saving is at most (x/L)D(a,L)+O(L^−4 x/L).

Pick a=a_L by ∫_s^t log v dμ_L=0. Equivalently D_a=0, since its two endpoints are continuous and D_a=(1/(6a²))∫_s^t log v dμ_L. This root exists near a₀ by the implicit function theorem; the derivative in a of the integral at a₀ and L=∞ is a₀(t−4s)>0. Unlike the fixed interval at a₀, the new middle interval is exactly mixable: log v has increasing density proportional to e^u/(1+u/L) on [−2a,a] and mean zero. [Wang–Wang Corollary 2.9](https://sas.uwaterloo.ca/~wang/papers/2011Wang-Wang-JMVA.pdf#page=13) couples three copies to have sum zero.

For the outside, couple low size v∈[δ,s] with two high sizes h(v) defined by μ_L([t,h(v)])=2μ_L([v,s]). Then h(s)=t, h(v)≥t, and |h'|=2ρ(v)/ρ(h)=2+O(log L/L) uniformly. Because t>4s with fixed slack, (v h(v)^2)'=h(v)[h(v)−2v|h'|]>0. Thus v h(v)^2≤1. Both families saturate the dual: each outside triple contributes deficit 1/2, as does each middle triple with zero log-sum. All leftover factors are high and can be paired, except at most one reserved singleton above √P and one parity singleton.

To discretize to the needed accuracy, shrink the entire matched size distribution by 1−L^−4 and use log bins of width ≤L^−4/2 (strict slack beats the three rounding errors). The pushed-forward density differs multiplicatively from original density by 1+O(L^−4), so discard an O(L^−4) fraction before rounding to obtain sufficient supply. More explicitly use O(L^4 log L) bins, bound the discrepancy in each by O((x/L)L exp(−c√L)), and discard or repair every triple touching an overdrawn bin; the sum of all deficits is o((x/L)L^−4). Rounding down each triple-bin type costs at most the cube of the number of bins, negligible. Two equal high bins require two distinct ranks, already counted with multiplicity in the supply. This yields the same saving (x/L)D(a_L,L) with an O((x/L)L^−4) error.

## Expansion

Let D_j(a)=∫_0^t w*(v)(log v)^j dv for j=0,1,2. Expanding the density, with the truncated lower endpoint contributing O(L^−4) to D(a,L), gives D=D₀−D₁/L+D₂/L²+O(L^−3) uniformly. The mean equation at a₀ gives ∫_s^t log v dv=0. Integration by parts gives D₁(a₀)=−D₀(a₀); in fact on the middle the derivative of w* is −1/(6av), and the residual integral is exactly the zero first moment. Since π(x)/(x/L)=1+1/L+2/L²+O(L^−3), the order-1/L term cancels.

At a₀, letting V₂=∫_s^t (log v)² dv, one has

    D₀''=(t−4s)/(6a), D₁'=V₂/(6a²),
    D₂−2D₀=V₂/(6a).

The first two follow by differentiating the defining moments; the third follows by integrating by parts with v[(log v)²−2log v+2]. Thus a_L=a₀+(D₁'/D₀'')/L+O(L^−2), and the remaining coefficient is

    κ = [V₂ − V₂²/(2a²(t−4s))]/(6a)
      = 0.065213641598745… .

The last displayed numerical value uses V₂=a²(t−4s), which follows at a₀ by evaluating the integral with v[(log v)²−2log v+2] and using the zero first moment. Equivalently κ=V₂/(12a).

```js
let l=.5,r=.99;
for(let i=0;i<60;i++){let a=(l+r)/2;
 if((1-a)*Math.exp(3*a)>1+2*a)l=a;else r=a;}
const a=(l+r)/2,t=Math.exp(a),s=t**-2;
const V2=(a*a-2*a+2)*t-(4*a*a+4*a+2)*s;
if(Math.abs(V2-a*a*(t-4*s))>1e-12)throw Error('zero-mean identity');
console.log({a,gamma:(t+2*s)/6,kappa:V2/(12*a)});
```
