# Period-240 Brier covers: shared-exponent exclusion and the tournament slope model

## Checked finite result

In each of the 3,317,760 minimum phase classes in [Shannon's complete period-240 enumeration](https://github.com/eliottcassidy2000/math/blob/a87b87d60c04ff59e274fa9f69dea70c25866836/research/shannon-brier240-all-eighteen-guard-phase-orbits-and-erasure.md), positive odd representatives k exclude prime powers on both multiplicative rays k·2^n±1 for n≥0. A separate normalized additive diagnostic complements [Euler's additive prime-only screen](https://github.com/eliottcassidy2000/math/blob/ad3da3d99b355c9d22a0bc17690593e8e5d9e2e0/research/euler-brier240-all-minimum-covers-obstinate.md) for that family. It neither classifies arbitrary periods nor proves that 509203 is the smallest Riesel number.

A prime power can have only a singleton guard, and that guard must be its base. Reversing the phase changes additive ownership into multiplicative ownership of the same sign, since k−ε·2^(−e) = 2^(−e)(k·2^e−ε) modulo every guard. For a singleton p, screen the other listed guards q≤61681. At each q list the powers of this fixed p through the first return to 1. The required residue must be present, and the positions a_q and lengths d_q of the resulting cycle readings must satisfy a_q≡a_r (mod gcd(d_q,d_r)) for all q,r. The two magnitudes on the additive side, and the global sign normalization, are handled by testing both residue signs. Translation of the phase board simply reindexes the multiplicative residues. On the additive side, translation by h also scales the rotated readings by 2^(−h), so it must be checked separately below.

## Replay and scope of translations

Use the linked Shannon enumeration up to construction of the map repr. The 480 restores consist of a global sign and all 240 translations. For multiplicative readings these are already absorbed in the cell and sign scan. For additive readings it is **not** enough to use 2^(−e) on the normalized representatives: an actual translate h changes this factor to 2^(−e−h), while the singleton owner is still picked on normalized e. No conclusion about the full additive family is claimed below.

Multiplicative result: 3,838,464 normalized singleton/absolute-sign cases, 1,416 cases admitted by individual other guards, 0 with compatible exponent positions. Additive diagnostic at translation zero: 688 individually admitted and 0 jointly admitted, not invariant under translation. For n≥1 the values k·2^n±1 are positive; n=0 is even and the odd covering divisor rules out a power of 2.

```js
const run = function({repr}) {
const T=repr[0].map(g=>{let p=Number(g.p),L=[1];for(let i=1;i<g.d;i++)L.push(2*L.at(-1)%p);return {p,d:g.d,L};});
const idx=T.map((_,i)=>i).filter(i=>T[i].p<=61681).sort((a,b)=>T[a].p-T[b].p);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const tables=T.map(({p})=>idx.map(i=>{let q=T[i].p;if(p===q)return null;let H=new Int32Array(q).fill(-1),a=1,n=0;do{H[a]=n++;a=a*(p%q)%q;}while(a!==1);return {H,n,q,i};}).filter(Boolean));
let singly=0, local=0, shared=0, rare=[];
for(let j=0;j<repr.length;j++){const R=repr[j];let owner=[Array(240).fill(-1),Array(240).fill(-1)];
 for(let i=0;i<R.length;i++){let {d,r,t,s}=R[i];for(let k=0;k<2;k++){let start=d&1?(k===s?r:null):k?t:r;if(start===null)continue;for(let e=start;e<240;e+=d)owner[k][e]=owner[k][e]===-1?i:-2;}}
 for(let k=0;k<2;k++)for(let e=0;e<240;e++){let i=owner[k][e];if(i<0)continue;for(let sw of [0,1]){singly++;let asked=[],good=true,coherent=true;
  for(let {H,n,q,i:l} of tables[i]){let {r,s,d}=R[l],base=T[l].L[(e-r+240)%d];if(s)base=-base;let val=((sw? -1:1)*(base-(k?-1:1))%q+q)%q;let ex=H[val];if(ex<0){good=false;break;}
    if(coherent)for(let [a,b] of asked)if((a-ex)%gcd(n,b)!==0){coherent=false;break;}asked.push([ex,n]);}
  if(good){local++;if(coherent){shared++;if(rare.length<10)rare.push([j,k,e,sw,T[i].p]);}}
 }}}
return {singly,local,shared,rare};
};
const a = run({repr:[...repr.values()]});
if(a.singly!==3838464||a.local!==1416||a.shared!==0)throw Error("multiplicative screen");
const addAtZero = function({repr}) {
const T=repr[0].map(g=>{let p=Number(g.p),L=[1];for(let i=1;i<g.d;i++)L.push(2*L.at(-1)%p);return {p,d:g.d,L};});
const idx=T.map((_,i)=>i).filter(i=>T[i].p<=61681).sort((a,b)=>T[a].p-T[b].p);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const tables=T.map(({p})=>idx.map(i=>{let q=T[i].p;if(p===q)return null;let H=new Int32Array(q).fill(-1),a=1,n=0;do{H[a]=n++;a=a*(p%q)%q;}while(a!==1);return {H,n,q,i};}).filter(Boolean));
let singly=0, local=0, shared=0, rare=[];
for(let j=0;j<repr.length;j++){const R=repr[j];let owner=[Array(240).fill(-1),Array(240).fill(-1)];
 for(let i=0;i<R.length;i++){let {d,r,t,s}=R[i];for(let k=0;k<2;k++){let start=d&1?(k===s?r:null):k?t:r;if(start===null)continue;for(let e=start;e<240;e+=d)owner[k][e]=owner[k][e]===-1?i:-2;}}
 for(let k=0;k<2;k++)for(let e=0;e<240;e++){let i=owner[k][e];if(i<0)continue;for(let sw of [0,1]){singly++;let asked=[],good=true,coherent=true;
  for(let {H,n,q,i:l} of tables[i]){let {r,s,d}=R[l],base=T[l].L[(e-r+240)%d];if(s)base=-base;let val=((sw? -1:1)*(base-(k?-1:1))*T[l].L[((240-e)%d)]%q+q)%q;let ex=H[val];if(ex<0){good=false;break;}
    if(coherent)for(let [a,b] of asked)if((a-ex)%gcd(n,b)!==0){coherent=false;break;}asked.push([ex,n]);}
  if(good){local++;if(coherent){shared++;if(rare.length<10)rare.push([j,k,e,sw,T[i].p]);}}
 }}}
return {singly,local,shared,rare};
};
const b = addAtZero({repr:[...repr.values()]});
if(b.local!==688||b.shared!==0)throw Error("normalized additive diagnostic");
```

## An exact slope-to-tournament dictionary

On the real torus of a complex elliptic curve choose an oriented integral basis and a primitive winding (p,q), with q odd and >1. The closed curve winds as t↦(pt,qt) modulo Z². Cutting by the horizontal circle shows q passages; label them in geometric order modulo q. Advancing along the curve adds p to the labels. For a standard embedded torus the same winding gives the torus knot T(p,q). On the passage labels define tournament arcs i→j when p⁻¹(j−i) is one of 1,…,(q−1)/2 mod q. There is no claim this recovers the slope from the tournament's abstract class: changing unit p relabels the same cyclic tournament.

Put m=(q−1)/2 and use winding order. An arc of displacement d has exactly m−d common out-neighbors, so the displacement-one arcs are intrinsic. They form a directed q-cycle and force the automorphism group to be C_q. The reachability topology nonetheless has just the empty and full open sets. More generally, retaining any subset of tournament edges, taking reflexive/transitive closure and using upward-closed sets gives topologies decreasing under edge addition, from discrete to the full reachability topology. The latter has one more open set than the number of strongly connected components because tournament condensation is a total order. The final topology of a transitive tournament thus still differs from discrete for q>1. The cyclic tournament compares C_3→C_2→1 with C_5→C_4→C_2→1 after forgetting the action and iterating abstract automorphism groups; this is not a Collatz equivalence.

## What carries from Moore, niches and tilings

C3 and C5 attain degree-two Moore bounds at radii 1 and 2; the degree-three Petersen graph attains the radius-two bound 1+3+6. A degree-three fan is not merely a larger degree-two phase clock: the no-collision constraint concerns all length-two branches, and local cap counts alone do not ensure a simultaneous assignment. This is the analogy with the shared exponent screen, not a Riesel reduction.

- [Burnside orbit enumerator](https://github.com/eliottcassidy2000/math/blob/24654d464722c9ef90215d8e1752fa3ba61e8395/04-computation/burnside_enum.c): separate symmetry restoration from checking a normalized representative; not all observables share the same invariance.
- [Petersen atlas](https://github.com/eliottcassidy2000/math/blob/744cd2b3cb1065ce3ce29de674b9544f4bff9c17/05-knowledge/results/petersen_tricks_s116k.out): named common-pair checks retain information a coarse count discards.
- [Finite-field tensor carry stencil](https://github.com/eliottcassidy2000/math/blob/928d81a0b8329d34b5ece168d056eb48c69c05b4/05-knowledge/results/finite_field_tensor_stencil_sparse_carry_certificate_20261212.md): individual projections may be feasible without a common admissible lift.
- [Perfect Mondrian square](https://github.com/platers/mondrian-problem), [hexagonal gluing](https://github.com/FreemanSlaughter/perfect-mondrian/tree/main/hexagon), and [four-way junction](https://github.com/FreemanSlaughter/perfect-mondrian/tree/main/four-way-junction) suggest recording shape tokens, exact seams and junction valence separately. The arithmetic counterpart records guard identity, signed cell and compatibility of a common exponent rather than just projected capacity.
