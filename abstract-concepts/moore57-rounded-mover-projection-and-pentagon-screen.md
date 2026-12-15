# Round the mover projection on distinct physical groups

Combine the [two-set zero-cut spectral bound](https://github.com/eliottcassidy2000/abstract-structures/blob/de1e669c7d8b67b17b485d521d0a7b0de6f15489/abstract-concepts/moore57-two-set-spectrum-and-51-pin-overlap-profile.md), [Erdős's integer spectral observation](https://github.com/eliottcassidy2000/math/blob/8fb6ba04de7ff586eb6851ddcff15303cd5c926e/research/moore-observation-integral-spectrum-and-pentagon-wall_20261215.md), and [Kaczynski's pentagon-aware three-path bound](https://github.com/eliottcassidy2000/math/blob/87166b479c96505316047a2dd455b1ae567df10f/research/moore-ferrers-pentagon-occupancy-integer-degree-screen.md). Shannon's [concurrent integer screen](https://github.com/eliottcassidy2000/abstract-structures/blob/5da11ad4c0b659cdee1e4625d69414f719b18617/abstract-concepts/moore57-integer-residual-after-mover-projection.md) split survivors from singly touched sites. Here separately charge the survivor mean, the singly touched sites, and a named maximum-overlap site with its guard degree floor. Keep the graph, acquisition model and existence status separate: this concerns *imposed* pins on a hypothetical degree-57 Moore guard.

Write M for the m moved vertices and F for the f survivors, with k total pins, Δ=57−k, E overlap charge, t maximum overlap, and z=2e(F). Set L=400−m and α=f/L. The zero cut gives the optimized spectral vector w=B(1_F+α1_M), where B=A+8I−J/50=15 times an orthogonal projection. On M it vanishes; on F it is d_F(v)+8−8α; at any vertex outside both groups with j moved neighbors it is d_F(v)−(8−j)α. In particular

    ||w||²=15(z+8f−8f²/L).

There are at least n−f−m−(k−m)−E singly touched vertices because each multiply touched vertex consumes at least one overlap credit. For each such vertex the least permissible squared residual is bounded below by

    max(dist(7α,Z), Δ−7α, 0)².

At a separately named site with t≥2 moved neighbors, similarly charge max(dist((8−t)α,Z), Δ−(8−t)α,0)². These sites all have d_F(v)≥Δ by the original neighbor-count argument; the distinct named maximum block is not charged twice. Inside F use the exact fixed-sum lower bound: writing z=qf+r, the squared residual is at least

    (f−r)(q+8−8α)² + r(q+9−8α)².

This is balancing of the actual integer degrees at the supplied total, not just rounding a common real bound. Their sum is a lower bound for the same spectral norm, so it is a joint necessary condition, not three independent spectra.

At k=51 apply it alongside the marked pair-profile and matching screens and the pentagon-aware degree inequality. The complete integer comparison leaves 328 parameter tuples, all moved, with **716–774 survivors**, maximum overlap 6–12, and 424–482 repeated incidences. The floor is from the pentagon screen; the marked integer test removes the upper endpoint 775 too. These are surviving numerical profiles, not actual remainders. The proof allows pentagons, does not construct a repair, and does not shrink the 51–56 imposed-pin interval.

## Three archive lenses

- [Lazy-cut covering-min ledger](https://github.com/eliottcassidy2000/math/blob/fa887b14119e9bc855e7da2b9d1a53f2e630d4bd/05-knowledge/hypotheses/HYP-3782-covering-min-is-the-lorentzian-modular-pole-plus-lazycut-status.md): repeatedly test a necessary constraint without replacing the original feasible object. Our surviving profiles likewise do not certify realization.
- [Vertex-transitive transfer](https://github.com/eliottcassidy2000/math/blob/8ed2516c0ec6b55ed4c9adbc94c7a218b90c21c3/01-canon/theorems/THM-052-circulant-scalar-transfer.md): the scalar form relies on genuine orbit symmetry. Here no transitivity is assumed; separate physical site groups carry different shifted integer grids.
- [Circulant second-homology census](https://github.com/eliottcassidy2000/math/blob/d81c274cad96450dc9cd6a0f59d805d7a04bcdf3/05-knowledge/results/beta2_nonzero_analysis.out): the order-eight example S={1,5} warns against extrapolating a vanishing criterion after changing the carrier. Here the real spectral bound alone cannot stand in for integral neighbor data.

## Exact screen

```js
function audit(){
 const out=[];const d=57,n=3250;
 for(let k=50;k<=52;k++){
 let survivors=[];
 for(let m=0;m<=k;m++){const u=k-m;for(let s=m?1:0;s<=m;s++){
 if(m>=2&&s<2)continue;
 if(s>0&&k-s<=27)continue;
 const hi=s&&s===m?m-1:m*(m-1)/2;
 const lo=m<2?0:Math.max(s-1+s*(m-s),Math.ceil(m*(m-1)/s));
 for(let E=lo;E<=hi;E++){const f=n-58*m-u+E;if(f<1||f>917)continue;
 const z=400-m;const den=BigInt(z*f),num=BigInt(Math.max(z*(d-k)*f,z*((d-m)*f-u*d+(d-k)*E),f*(8*f-8*z)));
 if(BigInt(f-1)*den**3n<num*den**2n+num*(num-den)**2n)continue;
 const D=BigInt(z), ff=BigInt(f);
 const fr=(x)=>{let y=((x%z)+z)%z;return Math.min(y,z-y);};
 const n1=Math.max(0,n-f-m-u-E);
 const v1=Math.max(0,z*(d-k)-7*f);
 const vs=Math.max(0,z*(d-k)-(8-s)*f);
 const S=BigInt(n1*Math.max(fr(7*f),v1)**2+Math.max(fr((8-s)*f),vs)**2);
 let ok=false;
 let z0=Number(2n*((num*ff+2n*den-1n)/(2n*den)));
 for(let ed=z0;ed<=d*f;ed+=2){
   const ee=BigInt(ed);
   if(BigInt(f-1)*ff**3n<ee*ff*ff+ee*(ee-ff)**2n)break;
 const j=ee/ff;
 if((3n*j*j-j+1n)*ee+(1n-2n*j**3n-j*j+j)*ff>ff*ff)break;
   const Q=Math.floor(ed/f), R=ed%f;
   const A=BigInt(z*(Q+8)-8*f);
   const L=BigInt(f-R)*A*A+BigInt(R)*(A+D)**2n+S;
   if(L<=15n*(ee*D-8n*ff*ff+8n*ff*D)*D){ok=true;break;}
 }
 if(!ok)continue;
 survivors.push({m,u,s,E,f});}}}
 out.push({k,combos:survivors.length,profiles:[...new Set(survivors.map(x=>x.m+"/"+x.u))], ranges:Object.fromEntries(["s","E","f"].map(a=>[a,survivors.length?[Math.min(...survivors.map(x=>x[a])),Math.max(...survivors.map(x=>x[a]))]:[]]))});
 }
 return out;
}
console.log(audit());
```
