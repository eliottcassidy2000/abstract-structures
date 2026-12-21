# Three orbit caps force Fano triples, not a one-outlier split

[The all-mass scalar theorem](https://github.com/eliottcassidy2000/math/blob/982aa4ff7dd88790aaad96ab0bf1cd4edc1aa95c/research/arithmetic-tensor-fourier-leakage-exact-one-outlier-threshold.md) finds an optimal two-site defect for total leakage. [The seven-clock example](https://github.com/eliottcassidy2000/math/blob/5a5453ac73b8fd9a0c248f9d99f37406e81a6b7c/research/arithmetic-tensor-fourier-leakage-seven-clock-orbit-tradeoff.md) shows two-site defects can compete under separate caps. Here separate caps do more: among nonconcentrated integral measures of mass 3, they **force three occupied sites**, and those sites are exactly the Fano difference triples.

## The genuinely Frobenius-orbit example

Take G=C7×C7, with doubling on the dual. Mark the whole vertical character axis (characters (0,b)) good. Of the other characters mark just (1,0), (2,1), (3,1) good. These three marks are all in distinct doubling orbits, each with one good character. Other nonvertical orbits are entirely omitted. An intact good orbit forces its characters to have unit modulus by the [exact orbit budget](https://github.com/eliottcassidy2000/math/blob/6e569f722ff968a484c3a13ec46a07c4707b390c/research/arithmetic-tensor-fourier-leakage-exact-orbit-budget.md). Hence the support is in one horizontal coset. Translation reduces to C7, and the three readings are exactly absolute frequencies 1, 2, 3. Give each marked orbit the cap log(3/√2); the intact and unmarked orbits cost zero.

Let ζ=e^(2πi/7). For the three unit atoms at {0,1,3}, the six ordered nonzero differences run through C7 minus 0. Therefore every nontrivial unnormalized squared modulus is 3+sum_(s=1)^6 ζ^(ks)=2. All three budgets are attained exactly.

For a two-site split (2,1), at some monitored frequency k the nonzero difference has absolute residue 3 (multiplication by the difference permutes the three absolute classes). The squared modulus there is 5−4cos(π/7)<2, so **every two-site split fails**. A concentrated measure still fits; the statement characterizes the nonconcentrated solutions.

For a three-site split, Parseval gives sum_(k=1)^6 |Ehat(k)|²=7·3−9=12. Conjugacy gives two readings at each of the three absolute frequencies. With each squared modulus at least 2, equality is forced everywhere. Inverting the squared-modulus spectrum gives cyclic difference multiplicity 1 at every nonzero difference. Any such triple has a unique ordered edge of difference 1. Translate that edge to 0→1; the third point can only be 3 or 5. Thus there are exactly 14 permitted nonconcentrated supports per horizontal coset, translations of {0,1,3} and its reflection, and all have the same Pareto vector.

## Why every positive scalar weighting misses this vector

The characterwise mass-three inequality in the all-mass scalar theorem gives that a three-site cost is at least the average of the costs of the three two-site candidates obtained by retaining a pair and doubling one of its sites. The choice of doubled end does not change the modulus. The inequality is strict at a nonconstant character because its proof bounds the positive difference by (3−s)(8s²+20s+14)>0 for s<3. In this example every marked frequency is faithful on the horizontal line, so all three inequalities are strict. Multiplying by any positive orbit weights and summing shows at least one of the same three two-site candidates has strictly smaller weighted total. That candidate still violates a cap. Thus positive weighted sums miss not just certain *distances*, but an entire different support size.

## Three reusable archive mechanisms

- [The three-element crown forces a Fano clock](https://github.com/eliottcassidy2000/math/blob/bd9a226666ce0df13e9ad76b3c9f6d506018486d/research/gilbreath-cyclic-exact-two-crown-prime-obstructions-through31.md#all-odd-abelian-groups-three-element-shore-forces-the-fano-clock): the same six distinct directed differences that make an exact count here make the balanced modulus there.
- [Frobenius on nine-label crowns](https://github.com/eliottcassidy2000/math/blob/75ec9231f8854c3f9ecfb578cf065c618c9d5b5b/research/riemann-gilbreath-crown-cyclic-prime-power-descent-obstruction.md): the product group changes how frequency constraints get grouped. Here extra dual coordinates separate three absolute frequencies into independently budgeted doubling orbits without changing the allowed horizontal supports.
- [The whole-word read vs. true rank](https://github.com/eliottcassidy2000/abstract-structures/blob/9ca6de7b37e9d6498ec39cd04e1375846b1b26c8/abstract-concepts/gilbreath-one-lie-with-indexed-digit-repair.md): an aggregate objective can miss decisive named constraints. Here every positive aggregate admits a cheaper two-site competitor, although no such competitor passes the actual simultaneous bounds.

Formal integral Fourier model only; this does not establish a leakage statement for consecutive prime data.

## Discrete orbit and triple replay

```js
console.log((()=>{
const n=7,z=t=>((t%n)+n)%n;
const orb=(a,b)=>[[a,b],[z(2*a),z(2*b)],[z(4*a),z(4*b)]].map(x=>x.join(",")).sort().join("|");
const good=[[1,0],[2,1],[3,1]],bars=new Set(good.map(v=>orb(...v)));
if(bars.size!==3||good.some(v=>!v[0]))throw Error("orbit");
let nT=0,trans=[];
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
 const S=[a,b,c],m=Array(n).fill(0);
 for(const x of S)for(const y of S)m[z(x-y)]++;
 if(m[0]===3&&m.slice(1).every(w=>w===1)){nT++;trans.push(S.join(","))}
}
const orbit=new Set();for(let t=0;t<n;t++)for(const k of [-1,1])orbit.add([0,1,3].map(x=>z(t+k*x)).sort((a,b)=>a-b).join(","));
if(nT!==14||orbit.size!==14||trans.some(s=>!orbit.has(s)))throw Error("difference sets");
return {nT};
})());
```
