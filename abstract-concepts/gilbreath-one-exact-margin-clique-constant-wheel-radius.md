# One exact signed wheel margin is strongly NP-complete with a constant radius

The [threshold lift](https://github.com/eliottcassidy2000/math/blob/12ad8b521aa335e99dcf877d963a5486ee43fa7a/research/gilbreath_unknown_wheel_phases_threshold_lift_overlapping_spans_20261214.md) can optimize one arbitrary signed margin with crossing locks, and [the common proximity chart](https://github.com/eliottcassidy2000/math/blob/edc85abb05417cdfddf3c047912bfd3595a4131f/research/gilbreath_unknown_wheel_phases_common_proximity_chart_crossing_spans_20261214.md) can hit one exact margin at bounded treewidth. Is the equality case easy without that width promise? The [two-lower-margin reduction](https://github.com/eliottcassidy2000/math/blob/2a40f0e36bf957ee6f72239e9d76f138a162f806/research/gilbreath_fixed_chart_rounding_ideals_two_margin_hardness_20261214.md) does not itself answer the single-equality question. Here **one exact comparison** is already strongly NP-complete at wheel 3 and fixed half-gap radius 3, using only conserved exact-span locks, dense original coefficients ±1, and reference half-gaps from {1,2,3,6}. Neither individual phase choices nor shared missed residues are supplied.

## Physical encoding from CLIQUE

Reduce [Karp's CLIQUE](https://cgi.di.uoa.gr/~sgk/teaching/grad/handouts/karp.pdf) on a simple graph with n vertices, m edges, and target t between 2 and n. Walk through named prefix classes: the root O, one class X_v for every vertex, and one class Y_e for every edge. Every subsequent occurrence of a class is tied to its first occurrence by an exact span-preservation lock. This makes its cumulative perturbation Z equal on all occurrences, with Z_O=0. Start the reference labels at 7 and increase by twice each specified reference half-gap d. Every logical driver below has d=3 or d=6, so all logical positions start with reference label 1 mod 3.

**Phase pins.** At the root and at an occurrence of every variable, add two stays in that same class, first with reference half-gap 2 and then 1. These give reference labels alternately 1,2,1 mod 3, with **zero** perturbation between the stays. At the root this fixes the shared omitted residue to 0. At every variable the two occupied phases 1+2Z and 2+2Z can both avoid 0 only if Z≡0 mod 3. Thus write Z=3x; the reduction does not feed preselected phases into the decoder.

**Binary vertices and implications.** Visit every variable from O by a d=3 driver and return with d=6. Radius 3 and positivity on the outgoing driver give 0≤x≤1 as an integer. Returning is always legal. To enforce y_e≤x_v for each end v of e, make an auxiliary trip O→Y_e→X_v→O, using half-gaps 3,3,6. The middle driver has half-gap 3+3(x_v−y_e), which is positive exactly for the wanted implication; the other two edges add no condition. All local constraints used here are ordinary radius and positivity on drivers, plus equality of named prefix occurrences.

**One radix equality.** Put B=1+max(m,binom(t,2)). Make B scored return trips for each X_v and one for each Y_e. Sign the outgoing driver + and the return driver −, and use − on all stays and all auxiliary trips. Since each trip returns to O, an auxiliary trip contributes zero and a scored trip contributes exactly 6x. Prescribe the single dense signed total
```
6 * (B*t + binom(t,2)).
```
After division by 6, the computed total is B Σ_v x_v + Σ_e y_e. Since both the actual and requested edge counts are strictly below B, equality demands exactly t selected vertices and binom(t,2) selected edges supported on those vertices. That is a t-clique. The reverse construction uses the clique and its edges. The number of drivers and all labels, lock spans and quota sizes are polynomial in the original graph size, and a physical integer tape is an NP certificate. This gives strong NP-completeness, including the decision whether the least successful radius is at most 3.

This is not hardness of Gilbreath itself or of marks forced by one valid fold sheet. The reference labels in this reduction are wheel-admissible, not asserted to be consecutive primes. The threshold lift for a **one-sided** comparison remains polynomial, and the subtree/mark-specific results are not contradicted.

## Archive transfers

- [Dense-order shuffle closure](https://github.com/eliottcassidy2000/math/blob/c16adbc79c0150e75aee0f08ecf10e3b55172c7e/07-reflections/dlo-shuffle-closure-cofinality-obstruction-klein-S428.md): two marked cuts reveal an obstruction hidden by a single endpoint read. The phase pins likewise use two residues to make the hidden offset unique, while the comparison still reads only one scalar.
- [Collatz two-clock source address](https://github.com/eliottcassidy2000/math/blob/8d4c960de0a564526585841438261b96d3fcf1ce/05-knowledge/results/source_address_two_clocks_20261004.md): two gradings must remain distinguishable in a common representation. Here the no-carry radix preserves both counts exactly; the ordinary unmarked sum would conflate them.
- [Chan–Pak star replay](https://github.com/eliottcassidy2000/math/blob/f58d5764cb4560559b10b84f7aadee796d3b736f/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/star_4096_replay.py): localized repeats can amplify one marked component while unmarked endpoint combinations are checked independently. The scored excursions amplify the vertex count; all unscored closed trips cancel regardless of their route.

## Replay

The following checks all 210 graph/size cases on two through four vertices against literal physical-driver feasibility on the proved binary domain, plus the wheel residue pin independently.
```js
const mod=(a,m)=>(a%m+m)%m, K=3;
function build(n,E,t){
 const B=Math.max(E.length,t*(t-1)/2)+1, ms=[{v:0,d:0,s:-1,h:7}],anchor=0;
 function add(v,d,s=-1){ms.push({v,d,s,h:ms.at(-1).h+2*d});}
 function pin(v){add(v,2);add(v,1);}
 function loop(v,scored=true){add(v,3,scored?1:-1);pin(v);add(anchor,6);}
 pin(0);
 for(let i=1;i<=n;i++)for(let j=0;j<B;j++)loop(i);
 E.forEach(([u,v],j)=>{
  const e=n+j+1;loop(e);
  for(const w of [u+1,v+1]){add(e,3);add(w,3);add(0,6);}
 });
 return {ms,T:6*(B*t+t*(t-1)/2)};
}
function valid(g,a,m=0){
 let score=0,last=0;
 for(const j of g.ms){
  const z=a[j.v],d=z-last;last=z;
  if(Math.abs(d)>K||j.d+d<1&&j.d!==0||mod(j.h+2*z-m,3)===0)return false;
  score+=j.s*d;
 }
 return score===g.T;
}
function clique(n,E,t){
 const e=new Set(E.map(x=>x.join()));
 for(let m=0;m<1<<n;m++){
  const x=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
  if(x.length!==t)continue;
  if(x.every((u,j)=>x.slice(j+1).every(v=>e.has([u,v].join()))))return true;
 }return false;
}
let checked=0,yes=0;
for(let n=2;n<=4;n++){
 const A=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)A.push([u,v]);
 for(let g=0;g<1<<A.length;g++){
  const E=A.filter((_,i)=>g>>i&1);
  for(let t=2;t<=n;t++){
   const model=build(n,E,t);let got=false;
   for(let b=0;b<1<<(n+E.length);b++){
    const a=[0,...Array.from({length:n+E.length},(_,i)=>3*(b>>i&1))];
    if(valid(model,a)){got=true;break;}
   }
   if(got!==clique(n,E,t))throw Error(JSON.stringify({n,E,t,got}));
   checked++;yes+=got;
  }
 }
}
for(let m=0;m<3;m++)for(let z=-8;z<=8;z++){
 const root=[7,11],pair=[7+2*z,11+2*z];
 const ok=root.concat(pair).every(h=>mod(h-m,3)!==0);
 if(ok!==(m===0&&mod(z,3)===0))throw Error("wheel phase pin");
}
console.log({checked,yes});
```
