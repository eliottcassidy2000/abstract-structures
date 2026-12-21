# The continuous Collatz escape coefficient varies by at least 1.2%

[Riemann's escape law](https://github.com/eliottcassidy2000/math/blob/4ec407880b08e23d338bed1dac67ec9633d62724/research/riemann-collatz-small-intercept-leading-escape-law.md) gives 1−R(b)=F(b)/2+o(b) uniformly as b↓0, where F is the stationary CDF of the real affine chain with maps x/2 and (3x+1)/2. Riemann and Erdős prove the dyadic coefficient is nonconstant. Here is a quantitative extension: the **ratio of its largest phase limit to its smallest is at least 9021/8914 > 1.012**. This concerns the continuous parity model, not individual positive Collatz orbits.

## Exact rational certificate

Let G(u)=F(u)/u on 1/2≤u<1. Use the endpoint identification G(1)=G(1/2). Stationarity gives F(x)=F(2x)/2 for 0<x≤1/2, so every 0<x≤1 satisfies F(x)=xG(u_x), where u_x is its dyadic phase. The stationary law has no atom at zero; equivalently it is strictly positive almost surely. The remaining identity, for x>1, is
```
F(x)=2 F(x/2) − F((x−1)/3).
```
Both arguments are smaller; this gives a finite exact linear combination of marked phase evaluations at each rational x. In the difference **F(50)−F(32)**, collect equal phases before taking signs. The positive coefficients have total 8914/81; absolute negative coefficients have total 3007/27 = 9021/81. If g_min and g_max denote the extrema over the phase circle, monotonicity implies
```
0 ≤ F(50)−F(32) ≤ (8914 g_max − 9021 g_min)/81.
```
The stationary CDF is continuous (the atom-maximization argument below) and F(1/2)>0 by a finite all-even suffix from some stationary bounded-height set of positive mass. Thus 0<g_min≤g_max. Since the limiting normalized escape coefficient along b=2^(−k)u is G(u)/2, the same ratio bound applies to its limsup and liminf.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function norm(a,b){const d=gcd(a,b);return [a/d,b/d]}
const add=([a,b],[c,d])=>norm(a*d+c*b,b*d);
const neg=([a,b])=>[-a,b], dbl=([a,b])=>norm(2n*a,b);
const memo=new Map();
function form(n,d){
 [n,d]=norm(n,d);const k=[n,d].join();
 if(memo.has(k))return memo.get(k);
 let m;
 if(n<=d){let v=n;while(2n*v<d)v*=2n;m=new Map([[(v===d?'1,2':norm(v,d).join()),[n,d]]]);}
 else{m=new Map([...form(n,2n*d)].map(([k,v])=>[k,dbl(v)]));
 for(const [k,v] of form(n-d,3n*d))m.set(k,add(m.get(k)??[0n,1n],neg(v)));}
 memo.set(k,m);return m;
}
function ratio(x,y,d=1n){
 let m=new Map(form(y,d));for(const [k,v] of form(x,d))m.set(k,add(m.get(k)??[0n,1n],neg(v)));
 let P=[0n,1n],N=[0n,1n];for(const v of m.values())if(v[0]<0n)N=add(N,neg(v));else P=add(P,v);
 return {P,N,nratio:Number(N[0]*P[1])/Number(N[1]*P[0]),m};
}

const a=ratio(32n,50n);
if(a.P.join()!=="8914,81"||a.N.join()!=="3007,27")throw Error("recurrence");
```

## An independent perturbation route to the escape law

This proof uses a smoothed transfer operator rather than estimating every conditional survivor law. For the odd-to-odd chain the gap K has law 2^(−k−1), k≥0, and its landing map is g_k(y)=(3/2^(k+1))y+1/2, y≥1/2. The fair Markov operator Q contracts the global Hölder seminorm of exponent β in (0,1) sufficiently small by κ=E[(3/2^(K+1))^β]<1; its stationary law μ has finite β-moment by the same affine contraction. The space with norm |μ f|+[f]_β splits into constants and μ-mean-zero functions, and the restriction of Q to the latter has norm ≤κ. The stationary odd-time law has no atoms: an atom of maximal mass at y>1/2 would force distinct preimages under every g_k to be atoms of that mass. The point y=1/2 has no preimage. The stationary bit-time law is that of 2^(−K)Y for independent K and Y∼μ, by looking back to the last odd bit. Consequently μ[Σ_k 2^(−k−1) 1(y<b2^k)]=F(b); replacing strict inequalities by weak ones makes no difference to this stationary integral.

Fix a smoothing width ε>0. Replace the complete-block survival indicator 1(y≥b2^k) by increasing, piecewise-linear upper and lower cutoffs in y/(b2^k), differing from the indicator only within ε of 1. Give a block of length k+1 the tilt (2r)^(−k−1), where r=1+O(b). Each smoothed operator T is an O_ε(b) perturbation of Q in the Hölder norm. For the tilt this follows by summability of geometric weights times k+1 and bounded affine slopes. For the loss due to killing, affected terms have b2^k≥1/(2(1+ε)), total weight O(b), and the input range of each loss is y≤(1+ε)b2^k. There g_k(y)≤1/2+3(1+ε)b/2, so the product of the Hölder cutoff with f∘g_k has uniformly bounded Hölder norm times ||f||. The same bound across the edge of its support follows by using the inside value of f and the zero outside multiplier.

In the constants/mean-zero decomposition, write T as [[1+a,ℓ],[v,Q₀+B]], with the four perturbation blocks O_ε(b), and ||Q₀||≤κ. The scalar equation λ=1+a+ℓ(λ−Q₀−B)^(−1)v has a unique real solution near 1 by contraction. It gives λ=1+a+O_ε(b²) and a right eigenfunction h=1+O_ε(b). In the basis h plus the old mean-zero space, the operator is upper triangular and its remaining diagonal block has norm ≤κ+O_ε(b). Thus T^j1(y) grows or decays with root λ at bounded y: the coefficient of λ^j h(y) is 1+O_ε(b), with exponentially smaller remainder, by the geometric sum of the upper triangular block.

Here a=μ(T−Q)1=2(1−r)−F(b)+O(ω(ε)b)+O_ε(b² log(1/b)), with ω(ε)→0. The tilt has total mass 1/(2r−1); in the lost tail, replacing tilted by fair weights costs O(b² log(1/b)). For the smoothing error sum the μ-masses of relative ε-neighborhoods of b2^k, weighted by 2^(−k−1). After the first possible cutoff these weights are O(b2^−j); any fixed number of levels is controlled uniformly in b by nonatomicity on a compact set, and the remaining sum is geometrically small. This proves the uniform ω(ε)b bound.

To test the bit-time rate R, sum the complete-block weights over j≥0, evaluating at the bounded start y=(3b+1)/2 after the first odd. Adding an unfinished run of evens changes the full generating sum by at most the factor 1/(1−(2r)^−1) and at least the factor 1. The smoothed operators bound the hard indicator from either side. Hence λ<1 for the upper operator proves convergence at r; λ>1 for the lower proves divergence. Take r=1−F(b)/2±ηb, first choose ε so ω(ε) is small compared with η, then let b↓0. Since η>0 is arbitrary this gives 1−R(b)=F(b)/2+o(b), uniformly over dyadic phase and with the same rate whether equality is retained or killed.

## Archive comparisons

- [Ehrhart / tournament independence evaluations](https://github.com/eliottcassidy2000/math/blob/3f5ab0a26cc0669a8c435ae72f7fad995469d43a/04-computation/ehrhart_independence_test.py): keep the signed evaluation, not just the total count. Here coefficients must be combined at *equal dyadic phases before taking absolute values*; that is what produces the rational oscillation bound.
- [Moser spindle and a Dehn/Niven obstruction](https://github.com/eliottcassidy2000/math/blob/32fe48360ce15f0f62d906c863dfeefa59c64474/07-reflections/the-hadwiger-needle-niven-equals-dehn-triviality-equals-the-HN-lattice-escape-s685.md): a finite arithmetic incompatibility can forbid an appealing geometric model. In our setting the formal linear model would even give F(17)−F(16)=−c/27 for c>0; no inference about unit-distance coloring is used.
- [Coxeter lattice and cut-and-project hierarchy](https://github.com/eliottcassidy2000/math/blob/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4/05-knowledge/hypotheses/HYP-3772-crystallographic-dimension-hierarchy-triple-six-lrc14.md): forgetting a marked coordinate can hide a surviving degree of freedom. Here the projection x↦log₂x mod 1 is exactly a phase circle and the surviving modulation is visible after dividing escape by b, not in the unscaled limit R(b)→1.
