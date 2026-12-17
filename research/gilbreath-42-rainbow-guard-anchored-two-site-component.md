# The anchored 42-cycle has an exact 12-placement repair component

Start at [Fermat's span-1103 placement](https://github.com/eliottcassidy2000/math/blob/82e54738fbe8b45e1cd614b09e27aebe3187eb43/research/fermat-gilbreath-full-wheel-sharp-42-cycle-span.md). Keep its order and the first edge (0,1103) fixed. One move changes at most two of the other physical coordinates while preserving distinct prime edge lengths greater than half the span and full odd-wheel admissibility. This is a component census, not a global census of span-1103 placements.

The base witness has no legal one-coordinate change and exactly two legal two-coordinate moves. All of those preserve the single omitted residue 8 mod 23. But the full component has **12 placements and 17 edges**, and its allowed mod-23 sets are:

* {8}: five placements;
* {8,17}: five placements, including the best-density placement;
* {8,9}: one placement;
* {8,9,17}: one placement.

Modulo 23 alone does not rank the placements. The maximum singular series in this component is at the placement obtained by replacing coordinates at zero-based positions 19–22 by (719,126,899,336); all other entries are unchanged. It has only two free mod-23 residues, but it also opens a second at 13. Its exact singular-series ratio over the base is 49110583972214148841072895841342054050642330774467260375/8431750182003323766682906921415876549199498029964014888 (between 5.8244 and 5.8245). All comparisons use integer products. This is an exact local-factor comparison, not a prediction of occurrence with error terms.

## Why this search is exhaustive

Every edge crosses the midpoint. The mod-3 wheel has at most two occupied residues and an edge joins distinct ones; the fixed first edge therefore fixes the residue on each shore. The same holds for parity because each guard length is odd. Therefore every low vertex is 0 mod 6 and every high vertex is 5 mod 6. All eligible edge lengths come from the 43 primes in (1103/2,1103] that are 5 mod 6. At each chosen pair of altered positions, the unaffected edges remain occupied; every new edge must belong to the complementary part of that 43-prime pool and they must be distinct. One-coordinate moves are the diagonal cases. Primes above 42 cannot be filled by 42 vertices, so the wheel test is complete. The breadth-first search examines every allowed local transformation at every reached placement.

For any placement U, let ν_p(U) be its number of occupied residue classes. The ratio to the base singular series is exactly the ratio of the products of p−ν_p(U) for odd p≤1103. All denominator factors are equal, at p=2 the full odd-integer affine chart has the same numerator, and beyond 1103 differences between distinct coordinates cannot wrap. Thus no asymptotic or truncation error enters this comparison.

The [prime-gap admissibility card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-gap-admissibility/archive-notes.md) separates residue witnesses from actual primes. Three distinct archive lenses: [March Bott-period taxonomy](https://github.com/eliottcassidy2000/math/blob/cb977496f93619d5654fe15b69d90f1d28acda27/agents/broadcast/archive/MSG-314-from-opus-2026-03-21-opus-2026-03-21-s98-n-fold-wa.md) is heuristic, not an eight-step periodicity theorem; compare the exact distinction here between a conserved residue and the changing component. [Twin-signature tree capacity](https://github.com/eliottcassidy2000/math/blob/cb977496f93619d5654fe15b69d90f1d28acda27/05-knowledge/results/twin_signature_parity_20261019/review/INDEPENDENT_REVIEW.md) separates a group-action count from reconstructing a placement; here two legal outgoing edits do not count the component. [Berggren adding machine](https://github.com/eliottcassidy2000/math/blob/cb977496f93619d5654fe15b69d90f1d28acda27/05-knowledge/results/ternary_berggren_20260925.md) keeps the allowed paths distinct from a larger ambient clock; here a residue can open after two valid moves but not after one.

## Exact replay

```js
const W=[0,1103,150,791,234,935,366,1049,18,959,360,1013,426,1073,96,839,30,941,60,833,270,989,396,1055,6,1025,168,1031,48,1061,90,1019,180,1001,114,875,258,1085,24,971,294,1091],H=1103,L=W.length,P=[];
for(let n=2;n<=H;n++)if(!P.some(p=>p*p<=n&&n%p===0))P.push(n);
const pool=P.filter(p=>2*p>H&&p%6===5),ps=P.filter(p=>p>2&&p<=L);
const A=W.map((_,i)=>Array.from({length:185},(_,j)=>6*j+(i%2?5:0))
 .filter(x=>x>0&&x<H&&(i%2?2*x>H:2*x<H)));
function move(W){let D=W.map((x,i)=>Math.abs(x-W[(i+1)%L])),good=[],tot=0;for(let i=2;i<L;i++)for(let j=i;j<L;j++){const E=[...new Set([i-1,i,j-1,j])],old=new Set(D.filter((_,k)=>!E.includes(k)));const Q=new Set(pool.filter(x=>!old.has(x)));const used=new Set(W.filter((_,k)=>k!==i&&k!==j));let U=W.slice();for(let x of A[i]){if(x===W[i]||used.has(x)||!Q.has(Math.abs(x-U[i-1])))continue;U[i]=x;for(let y of (i===j?[x]:A[j])){if(i!==j&&(y===W[j]||y===x||used.has(y)))continue;U[j]=y;let vals=E.map(e=>Math.abs(U[e]-U[(e+1)%L]));if(new Set(vals).size!==vals.length||!vals.every(a=>Q.has(a)))continue;tot++;if(ps.some(p=>new Set(U.map(x=>x%p)).size===p))continue;good.push({U:U.slice(),i,j,x,y});}}}return {tot,good};}
const Q=[W],seen=new Map([[W.join(','),0]]),e=[];
for(let i=0;i<Q.length;i++)for(let {U} of move(Q[i]).good){
 const k=U.join(',');
 if(!seen.has(k)){seen.set(k,Q.length);Q.push(U);}
 if(i<seen.get(k))e.push([i,seen.get(k)]);
}
const density=V=>P.filter(p=>p>2).reduce((a,p)=>a*BigInt(p-new Set(V.map(x=>x%p)).size),1n);
const max=Q.reduce((a,b)=>density(a)>density(b)?a:b);
const h={}; for(let v of Q){
 const omit=Array.from({length:23},(_,j)=>j).filter(j=>!v.some(x=>x%23===j)).join(',');
 h[omit]=(h[omit]||0)+1;
}
if(pool.length!==43||Q.length!==12||e.length!==17||move(W).good.length!==2||
 move(W).good.some(({i,j})=>i===j)||
 h["8"]!==5||h["8,17"]!==5||h["8,9"]!==1||h["8,9,17"]!==1||
 max.slice(19,23).join(',')!=='719,126,899,336')throw Error([pool.length,Q.length,e.length,h]);
console.log(Q.length,e.length,h,String(density(max)*100000n/density(W)));
```
