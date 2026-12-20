# Four Paley anchors: the elliptic trace that all four faces miss

Let q be an odd prime power congruent to 3 modulo 4. In the Paley tournament orient u→v if χ(v−u)=1, where χ is the quadratic character with χ(0)=0. For four ordered distinct anchors A=(a₀,a₁,a₂,a₃), let N_A(s) count exterior vertices with labeled sign vector s in {±1}⁴. Fix the field size and the six anchor arcs.

**Exact readout.** The four elliptic traces for the cubics obtained by omitting one anchor determine *all four three-anchor marginal distributions*, but not the joint distribution. A fifth integer, the trace of the smooth projective completion of y²=∏(x−aᵢ), completes the reconstruction.

For J⊆{0,1,2,3}, the Walsh moment W_J of N is Σ_{x∉A}∏_{i∈J}χ(x−aᵢ). The unrestricted sum is q for J empty, 0 for singletons, and −1 for a pair. For the last identity, scale the two roots to 0,1 and substitute t=x/(x−1) away from x=1; χ(x(x−1))=χ(t) and t ranges over the field except 1. In each case subtract the contributions at the four anchors using the six known arcs (and χ(0)=0). For |J|=3, the unrestricted sum is −a_q for the corresponding monic cubic, since there is one point at infinity. Subtract the one possibly nonzero contribution at the omitted anchor. For |J|=4 the four anchor contributions are zero; the monic quartic has two rational points at infinity since in coordinates z=1/x and w=y/x² one has w²=1 at z=0. Thus W_full=−1−a_q. The finite Fourier inversion is N_A(s)=2⁻⁴ Σ_J W_J ∏_{i∈J}s_i.

**First prime example.** At q=79, A=(0,1,3,18) and B=(0,1,3,42) have the same arc signs (+,−,+,+,−,−) and the same four cubic traces (−8,12,8,−4), in omission order. Their quartic traces are −16 and +16. Every cell of N_A−N_B equals twice its sign parity, so all proper marginals agree. Exactly 16/75 of mass separates the two normalized laws in total variation. Sending the fourth branch point to infinity by t=x(1−a₃)/(x−a₃) gives respective Legendre parameters 35 and 70. Both have j=3 in F₇₉ by the Legendre j formula; it is nonexceptional, and the opposite nonzero traces distinguish the two quadratic twists. Neither the directed anchor graph nor knowledge of this common j repairs the missing twist sign.

To check minimality among primes q≡3 mod 4, normalize the first two ordered anchors to 0,1. Any two tuples with the same anchor arcs have the same first-edge character, so these two normalizations change all signs by a common ±1. Hence the paired face traces are still equal and the quartic traces unchanged. Exhaust all ordered distinct remaining anchors at each prime:

```js
const check = p => {
  const chi=Array(p).fill(-1); chi[0]=0;
  for(let i=1;i<p;i++) chi[i*i%p]=1;
  const lookup=new Map(), v=t=>chi[(t+p)%p];
  for(let a=2;a<p;a++) for(let b=2;b<p;b++) if(a!==b) {
    const A=[0,1,a,b];
    const edges=A.flatMap((t,i)=>A.slice(i+1).map(u=>v(u-t)));
    const s=[0,0,0,0,0];
    for(let x=0;x<p;x++) {
      const r=A.map(t=>v(x-t));
      for(let j=0;j<5;j++) s[j]+=r.reduce((u,z,i)=>i===j?u:u*z,1);
    }
    const key=[...edges,...s.slice(0,4)].join(",");
    const old=lookup.get(key), trace=-1-s[4];
    if(old && old.trace!==trace) return [old,{A,trace}];
    if(!old) lookup.set(key,{A,trace});
  }
};
for(const p of [3,7,11,19,23,31,43,47,59,67,71,79]) console.log(p, check(p));
```

## Three archive transfers

- [Legendre frieze strips and four-Pfaffians](https://github.com/eliottcassidy2000/math/blob/2ba93dab07b14a9a816914ff86a5a73d298ff29f/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): the equal six arc signs give equal Pfaffian automatically, so a four-Pfaffian cannot distinguish these quartic twists.
- [Reversible aliquot coordinates](https://github.com/eliottcassidy2000/math/blob/b7285c3d9a5242f0a5a7a356a0d90459ab76050e/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/ALIQUOT_MODULAR.md): just as a difference isolates a missing coordinate there, subtracting the known lower Walsh sum from **one** exterior sign-cell count recovers the quartic trace here. Reading all 16 cells is unnecessary once the faces are known.
- [Zeckendorf Fibonacci cube](https://github.com/eliottcassidy2000/math/blob/e992a76d60dac6308eecc55ff4983922f50751b4/07-reflections/lucas-summand-graph-zeckendorf-geometry.md): on its four-bit no-adjacent-ones support the positive-bit indicators xᵢ satisfy xᵢxᵢ₊₁=0. Every surviving monomial has degree at most two, so all pair marginals determine the entire law. The full Paley sign cube has no such restriction, and the fourth-degree defect is real.

**Scope.** This is a local finite-field point-count dictionary, not a rank computation, global Euler-product comparison, or proof of BSD. The [official December 19 release](https://github.com/openai/math/blob/main/history.md#december-19-2026) describes a rank claim over Q, explicitly not a general leading-coefficient formula. The local theorem does not rely on that claim.
