# Symmetric common padding removes first-order reliability crossing drift

The [many-crossings construction](https://github.com/eliottcassidy2000/abstract-structures/blob/48a0a9cead8a66c6e629b53727120b44bb9432d7/matrix-tournament/masked-products-arbitrary-reliability-crossing-count.md) makes actual crossings converge to the baseline tilt locations by adding common blocks. A particular choice of common blocks accelerates this convergence: add **the union of the two original masks** to both sides. The crossing position then has no linear drift in the reciprocal pad count, and its quadratic drift has an exact formula. This is within the same marked block, two-error spectral model.

Let A and B be equal-cut symmetric masks. Write P_A(s)=Σ_A w^s, P_B(s)=Σ_B w^s, S=P_A(2)=P_B(2), and fix Δ=3/2. Set s(λ)=2(1+λ)/(Δ+λ) and suppose P_A−P_B has a simple zero at s(λ_*) for λ_*>0. For integer N, set
```
A_N=(N+1)A⊔NB,   B_N=NA⊔(N+1)B,   ε=1/(2N+1).
```
After discarding a shared constant independent of λ, their duals can be written
```
F_±(λ,ε)=F₀(λ)+(Δ+λ)log₂(1±ε d(λ)),
d=(P_A(s)−P_B(s))/(P_A(s)+P_B(s)).
```
Here F₀ is the dual for W=A⊔B, with both numerator and square-mass denominator of its block probabilities included. This identity is exact because both padded square masses are (2N+1)S and the new width sum at exponent s is (2N+1)(P_A+P_B ± ε(P_A−P_B))/2. Define η_* = −F₀′(λ_*)/2, the baseline error exponent for this tilt. For large N the local crossing is unique and
```
η_N = η_* + ε² [g″g′/(4F₀″) − F₀‴(g′)²/(12(F₀″)²)] + O(ε⁴),
g(λ)=(Δ+λ)d(λ)/ln 2.
```
The derivatives in brackets are at λ_*. In particular convergence is quadratic rather than the generic linear scale.

## Proof through the optimized value, not just the dual

Around λ_* the baseline dual is strictly convex, with F₀″>0 by the positive variance of its nonuniform finite width law under the tilt. The minimizer near any η near η_* is analytic in η and ε by the stationary equation and implicit function theorem. For the positive branch write its dual as F₀+εg+ε²h+ε³j+O(ε⁴), where h=−(Δ+λ)d²/(2ln 2), j=(Δ+λ)d³/(3ln 2). At λ_* both h′ and j are zero. If λ₀ minimizes the unperturbed dual at a given η, the first change in the multiplier is x=−g′(λ₀)/F₀″(λ₀). At η_* the optimized ε³ coefficient equals
```
j+h′x+g″x²/2+F₀‴x³/6 = g″x²/2+F₀‴x³/6.
```
All terms involving the second change in the multiplier cancel by F₀″x+g′=0. Swapping ε→−ε swaps the masks, so the rate difference divided by 2ε is even analytic, starting with g(λ₀(η)). Its derivative at η_* is −2g′/F₀″≠0 (the dual zero was simple). The implicit root is therefore even analytic, with the shown quadratic coefficient obtained by canceling its ε² term. This proves the stated remainder and local uniqueness.

For the already known one-crossing widths 1,4,16,64,256 with signed multiplicities (512,−736,252,−29,1), λ_*=1/2. The replay gives η_*≈0.1328072725 and quadratic drift coefficient ≈0.0011668676. These decimal values are illustrative; the drift formula and cancellation are exact.

```js

const Δ=1.5,L=0.5, widths=[1,4,16,64,256], signed=[512,-736,252,-29,1], abs=signed.map(Math.abs);
const sum=(s,c,j=0)=>widths.reduce((z,w,i)=>z+c[i]*w**s*Math.log(w)**j,0);
const h=Δ+L,s=2*(1+L)/h,sp=2*(Δ-1)/h**2,log2=Math.log(2);
const T=sum(s,abs), D1=sum(s,signed,1),D2=sum(s,signed,2);
const m=sum(s,abs,1)/T,v=sum(s,abs,2)/T-m*m, k3=sum(s,abs,3)/T-3*m*v-m**3;
const F2=h*sp**2*v/log2,F3=(-3*sp**2*v+h*sp**3*k3)/log2;
const g1=h*sp*D1/T/log2,g2=h*sp**2*(D2/T-2*m*D1/T)/log2;
const eta=-(Math.log(T)+h*sp*m-Math.log(sum(2,abs)))/(2*log2);
const drift=g2*g1/(4*F2)-F3*g1**2/(12*F2**2);
if(Math.abs(sum(s,signed))>1e-8)throw Error("not a root");
console.log({eta,drift,F2,F3,g1,g2});
```
