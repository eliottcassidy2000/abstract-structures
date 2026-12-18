# Eight conjugate orbit totals force scale eight on the four 490-row pools

On each of the [four minimal 490-permutation pools](https://github.com/eliottcassidy2000/math/blob/2ff422cb0821c785f43674a54d5d931ec54de27b/research/septenary39-minimum-eight-lift-pool-odd-scale-490.md), the least positive scale with repetitions is **8**, even without imposing any symmetry on the bank. **No positive scale** works with distinct rows on any of the four pools. These are support-restricted conclusions; an unrestricted width-39 bank is still open.

The [single-normalizer orbit-norm test](./septenary39-orbit-norm-divisibility-asymmetric-scale-obstruction.md) already excludes scales 1–4 with repeats. For distinct rows it is enough by itself: impose orbit totals at most the corresponding orbit sizes. All scales 1–12 then fail on all four pools; scale 13 would already require 507 distinct rows.

## Compatibility without assuming equal conjugate profiles

Write G for the Fano group of order 168 and N for an order-21 normalizer. Fix a normalizer orbit O inside a G-orbit F of rows. An asymmetric bank with nonnegative integer row coefficients x has a whole-Fano-orbit total T_F. At each of the eight conjugate views, the exact norm test gives a possibly **different** profile; its O coordinate is the sum of x over a translate of O. Across all eight views those O coordinates must sum to

    8 |O| T_F / |F|.

Proof: the eight translates are indexed by left cosets of N. Their indicator functions sum to a G-invariant function on F, hence constant. Its total is 8|O|. This proof counts translates with multiplicity even if two images of O happen to be identical. All eight profiles must give the same T_F when their entries in F are added, since every translate stays inside F. These are necessary conditions on the profile vectors, not a requirement that all views see the same profile.

Group the exact nonnegative profiles by their full-orbit totals. In each group, test whether **eight** profile vectors, with repetitions and no ordering restriction, can sum to the specified target. Two pair sums give a four-profile sum; test complements of four-profile sums. Coordinates are packed in base 4096 without carry: in the checks at d≤7, even the sum of eight entire bank sizes is at most 2184. This is exact vector equality, not fingerprinting.

| Pools | Scale 5 profile groups | Scale 6 | Scale 7 |
|---|---:|---:|---:|
| 17 and 34 | none | 1 | 2 |
| 80 and 96 | 30 | none | 80, 165 |

Every group in the table fails the eight-profile sum test. The old 8D sorted positive seed on each pool attains 8, since each pool contains the support of at least one of its two constituent fully invariant seeds, with repetitions allowed.

The closest analog in the atlas is the [Gilbreath mandatory-offset clock](../concepts/fixed-fiber-ledger/gilbreath-hub-mandatory-offset-clock.md): an incidence total can remain exact across several views without any one view recovering the whole object. Here the conserved totals are the whole-Fano-orbit masses. Unlike the singleton-profile argument on the [named 410-row carrier](https://github.com/eliottcassidy2000/math/blob/6605f5758de5c6419abd0d1b689293ed6e0b38fa/research/hardy-septenary39-conjugate-orbit-aggregate-excludes-distinct-carriers.md), the argument allows every conjugate independently to choose a profile inside the common mass class.

## Replay

Start with the [minimum-lift setup](https://github.com/eliottcassidy2000/math/blob/ca343eb82eeaab48f143e43f200b8b5e88fbf623/research/littlewood-septenary39-outside-all-minimum-invariant-lifts.md) through the `lift carrier` assertion. Append the normalizer and `bound` function from the [410-row replay](https://github.com/eliottcassidy2000/math/blob/6605f5758de5c6419abd0d1b689293ed6e0b38fa/research/hardy-septenary39-conjugate-orbit-aggregate-excludes-distinct-carriers.md) before its loop over the two named carriers. `bound` enumerates free coordinates with caps smaller than the elimination prime 1009, then verifies candidates in the original integer equations. In the uncapped branch, x_O is at most 39d≤273; no valid pivot representative is lost. Run:
```js

const by=new Map, sizes=new Map;for(const k of keys){const P=[...new Set(GA.map(g=>act([...k].map(Number),g).join("")))];for(const y of P)by.set(y,k);sizes.set(k,P.length);}
const OSize=new Map(B.map(x=>[x.key,x.orbit.length]));
function groups(Q){let G=new Map;for(const L of Q.sols){const S={};for(const [k,w] of L)S[by.get(k)]=(S[by.get(k)]||0)+w;const key=Object.entries(S).sort().flat().join();if(!G.has(key))G.set(key,{S,L:[]});G.get(key).L.push(L);}return [...G.values()];}

function sums(q){
 return groups(q).map(({S,L})=>{
 const X=L[0].map(([k])=>k), T=X.map(k=>8*OSize.get(k)*S[by.get(k)]/sizes.get(by.get(k)));
 if(T.some(x=>!Number.isInteger(x)))return {m:L.length,pass:false,reason:"nonintegral"};

 const enc=A=>A.reduce((s,x,i)=>s+(BigInt(x)<<BigInt(12*i)),0n),target=enc(T), D=L.map(x=>enc(x.map(a=>a[1]))), have=new Map;
 const two=new Set;
 for(let i=0;i<D.length;i++)for(let j=i;j<D.length;j++)two.add(D[i]+D[j]);
 const pair=[...two];
 for(let i=0;i<pair.length;i++)for(let j=i;j<pair.length;j++){const z=pair[i]+pair[j];if(z<=target)have.set(z,1);}
 for(const z of have.keys())if(have.has(target-z))return {m:L.length,pass:true,nb:have.size,pairs:pair.length};
 return {m:L.length,pass:false,nb:have.size,pairs:pair.length};
 });
}

for(const mask of [17,34,80,96]){
 const K=out.solutions.flatMap((L,i)=>mask>>i&1?L.map(([j])=>keys[j]):[]);
 const pool=new Set(K.flatMap(k=>GA.map(g=>act([...k].map(Number),g).join(""))));
 const U=B.map((_,i)=>i).filter(i=>pool.has(B[i].key));if(pool.size!==490||U.length!==30)throw Error("pool");
 for(let d=1;39*d<=490;d++)if((bound(U,21*d).sols||[]).length)throw Error("distinct scale "+d);
 const sig=[];
 for(let d=5;d<=7;d++){
  const sols=bound(U,21*d,false).sols||[];
  if(sols.some(L=>L.reduce((s,e)=>s+e[1],0)!==39*d))throw Error("orbit totals");
  const F=sums({sols});
  if(F.some(g=>g.pass!==false))throw Error("conjugate sum");
  sig.push(F.map(g=>g.m).sort((a,b)=>a-b));
 }
 if(JSON.stringify(sig)!==(mask<50?"[[],[1],[2]]":"[[30],[],[80,165]]"))throw Error("profiles");
}

```
