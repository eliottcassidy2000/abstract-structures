# Exact three-append trade: 195 old drivers, two unranked guards or three ranked guards

At p=20,831,299, Weil's [exact span comparison](https://github.com/eliottcassidy2000/math/blob/a241a000e918b0e67c21a39ab70c14e59e5434a3/research/weil-gilbreath-three-gap-exact-span-and-two-guard-frontier.md) uses S=129 and reaches width 236 with no guards. The same old edge has its certified binary suffix from depth 161 (use the old full-prefix replay in that source for this inherited input). Here the baseline wheel is {3,5,7}. Accept the same set of positive triples of sum at most 129, or pin the endpoint exactly.

**At width 195, precisely two extra unranked prime guards or three extra ranked checks are necessary and sufficient.** In either span model, there are six optimal prime pairs:
`{13,29}, {13,718321}, {2447,25189}, {2447,827}, {25189,8513}, {827,8513}`.
There are 32 optimal ranked triples, also identical in the two models. A small one tests 13 at rank 2 and 29 at both ranks 1 and 2. In particular, [the single absolute versus multiple named exclusion for the eight-gap startup](https://github.com/eliottcassidy2000/math/blob/20fd7a215cc6c14ee680356e13d68c0a8a253364/research/cauchy-gilbreath-eight-span-one-absolute-composite-guard.md) extends to a reverse-direction budget comparison: the same global prime excludes different candidates at different ranks. Examples from the other archive threads are Ferrers residual budgets, Rule 90's binary-suffix transport, and exact [named versus unmarked driver recovery](https://github.com/eliottcassidy2000/abstract-structures/blob/e933c260ecfa8ff94cfc9e62f4456075e5e43df2/concepts/marked-path-jet-comparison/gilbreath-exceptional-edge-raw-quartet-factor-replay.md).

Width 195 is sharp for {3,5,7,13,29}: the pinned triple (6,9,114) survives the wheel and has state (1,1,3) after 194 drivers. A one followed by all zeros preserves a failure: (0,0,2) is fixed under zero and has third bottom 2. With an empty suffix the third bottom is already 2. This sharpness is about the model of an unspecified binary suffix, not the actual later prime edge.

## Exact suffix test
For state (x,y,z) a new old bit u acts by (|x−u|,|y−x|,|z−y|). The three bottoms if we terminate now are x, |x−y|, and ||x−y|−|y−z||. If these are ≤1 then x≤1, y≤2, z≤4. Remove states from this finite set until both binary transitions stay inside. This leaves 17 states and is exact for safety under **every finite binary suffix**, including empty. For each triple not in this set after 195 drivers, factor its three marked endpoints and retain their divisibility failures. The replay finds 17 bad triples with only the cap, six if pinned. A guard bank works iff it meets every resulting failure mask. Mask branching is complete because any solution must pick a member of the first uncovered mask. Arbitrary larger prime guards are covered: a prime that divides none of the failure endpoints cannot help. All computations are finite.

```js
const p=20831299,seq=[];
function prime(x){
 if(x<2||x%2===0)return x===2;
 for(let d=3;d*d<=x;d+=2)if(x%d===0)return false;
 return true;
}
for(let x=p-7000;x<=p+270;x++)if(prime(x))seq.push(x);
const j=seq.indexOf(p),e=[];
for(let i=1;i<=j;i++){
 let h=(seq[i]-seq[i-1])/2;
 for(let k=0;k<e.length;k++){const a=e[k];e[k]=h;h=Math.abs(a-h);}
 e.push(h);
}
const S=(seq[j+3]-p)/2;

const f=(x,y,z,b)=>[Math.abs(x-b),Math.abs(y-x),Math.abs(z-y)];
const key=(x,y,z)=>(x*128+y)*128+z, out=(x,y,z)=>Math.max(x,Math.abs(x-y),Math.abs(Math.abs(x-y)-Math.abs(y-z)));
let A=[];for(let x=0;x<=1;x++)for(let y=0;y<=2;y++)for(let z=0;z<=4;z++)if(out(x,y,z)<=1)A.push([x,y,z]);for(;;){const B=A.filter(t=>[0,1].every(b=>A.some(u=>u.join()===f(...t,b).join())));if(A.length===B.length)break;A=B;}
const OK=new Uint8Array(25000);for(const t of A)OK[key(...t)]=1;

const D=Array.from({length:S+1},(_,i)=>{let n=p+2*i,A=[];for(let q=3;q*q<=n;q+=2){if(n%q!==0)continue;A.push(q);while(n%q===0)n/=q;}if(n>1&&n!==p+2*i)A.push(n);return A;});
const pool=[[],[]], keyR=(q,j)=>q+":"+j;
for(let a=1;a<=S-2;a++)for(let b=1;b<=S-a-1;b++)for(let c=1;c<=S-a-b;c++){
 let es=[a,a+b,a+b+c];if(es.some(i=>D[i].some(q=>[3,5,7].includes(q))))continue;
 let x=a,y=b,z=c;for(let i=0;i<195;i++){const u=Math.abs(x-e[i]),v=Math.abs(y-x),w=Math.abs(z-y);x=u;y=v;z=w;}
 if(OK[key(x,y,z)])continue;
 let mask=es.flatMap((i,j)=>D[i].map(q=>keyR(q,j+1)));pool[0].push({a:[a,b,c],mask});if(a+b+c===S)pool[1].push({a:[a,b,c],mask});
}

function best(A,ranked){
 const V=A.map(o=>[...new Set(o.mask.map(x=>ranked?x:x.split(":")[0]))]);
 let k=8,ans=new Set();
 function rec(T,B){const t=[...B].sort((a,b)=>a.length-b.length)[0];if(!t){if(T.length<k){k=T.length;ans.clear();}if(T.length===k)ans.add(T.slice().sort().join("|"));return;}if(T.length>=k)return;for(let x of t)rec([...T,x],B.filter(b=>!b.includes(x)));}
 rec([],V);return {k,solutions:[...ans].sort()};}
const results=pool.map(A=>({n:A.length,ranked:best(A,true),plain:best(A,false)}));
if(A.length!==17||results.map(r=>[r.n,r.ranked.k,r.ranked.solutions.length,r.plain.k,r.plain.solutions.length].join()).join(";")!=="17,3,32,2,6;6,3,32,2,6"||JSON.stringify(results[0].ranked)!==JSON.stringify(results[1].ranked)||JSON.stringify(results[0].plain)!==JSON.stringify(results[1].plain))throw Error("census");
const spanWitness=[6,9,114];
let state=spanWitness;for(let i=0;i<194;i++)state=f(...state,e[i]);
if(state.join()!=="1,1,3"||[6,15,129].some(i=>D[i].some(q=>[3,5,7,13,29].includes(q))))throw Error("sharpness");
console.log(results);
```
