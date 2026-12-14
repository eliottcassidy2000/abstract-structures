# Exact cap for a bridge between two last two-hot templates, on the wheel through 23

**The minimum possible maximum half-gap is 18**, or 36 in physical coordinates (raw normalized gap cap 17), for the eight-prime bank {3,5,7,11,13,17,19,23}. This is restricted to the four named depth-37 templates of the [nonoverlap card](https://github.com/eliottcassidy2000/abstract-structures/blob/c6b42c246733cae4083a4d662e12aae7da6ad54c/abstract-concepts/gilbreath-marked-prime-comparisons/two-hot-extremal-disjointness.md), with arbitrary intermediate wheel-admissible sites and no intervening hot quota. It sharpens the smaller-bank [gap-26 argument](https://github.com/eliottcassidy2000/abstract-structures/blob/b09f8c59346d6d6c80992444bc9507aec0ae6fae/abstract-concepts/gilbreath-marked-prime-comparisons/two-hot-extremal-spacer-forces-large-gap.md). The published [larger-bank barriers](https://github.com/eliottcassidy2000/math/commit/9819dc96801387404226b846993d15ff0045da29) need not be sharp and use increased spacing. The finite wheel bridge here is not a consecutive-prime realization.

## Exact reduction

Choose a single missing residue at each prime and translate them all to zero by CRT. The available sites are precisely the integers coprime to M=111546435. Conversely any strip using only these sites passes the bank. Each template has two start residues modulo M, giving eight tagged start states. For fixed states and distinct template occurrences, overlap is impossible by the mod-19 test, so orient them left to right. Take the first translate of the right start at or after the left end. For a fixed pair of states every later translate only lengthens that interval, making the minimum-maximum half-gap no smaller. For fixed endpoints the minimum-maximum half-gap is just the largest gap in the full list of available sites between them: dropping any available site can only coalesce steps.

Each of the 64 resulting nearest intervals contains both endpoints of an available-site gap of length at least 18. The check uses 70 internal gaps of size ≥18 over one period and their translates. This is a sufficient list; no boundary-crossing gap is needed for the lower test. One witness uses template 4 starting at 108115454 (ending at 108115564) and template 2 starting at 114977306. Taking every available site between the two endpoints has maximum half-gap exactly 18. This yields a literal admissible bridge once the four template interiors are left unchanged.

## Replay

```js
const words=["01013212232221202108701231012322212312","21013212232221202108701231012322212312","21321222321013210780120212223221231010","21321222321013210780120212223221231012"];
const W=[3,5,7,11,13,17,19,23],M=W.reduce((x,y)=>x*y,1);
const S=[];
for(const [i,w] of words.entries()){
 const a=[0];for(const g of w)a.push(a.at(-1)+Number(g)+1);
 let Q=1,L=[0];
 for(const p of W){
  const G=new Set(a.map(x=>(p-x%p)%p)),N=[];
  for(const x of L)for(let k=0;k<p;k++){let y=x+k*Q;if(!G.has(y%p))N.push(y);}
  Q*=p;L=N;
 }
 if(L.length!==2)throw Error("states");
 S.push(...L.map(s=>[s,s+a.at(-1),i+1]));
}
const bad=new Uint8Array(M);
for(const p of W)for(let i=0;i<M;i+=p)bad[i]=1;
const gaps=[];let last=1;
for(let i=2;i<M;i++)if(!bad[i]){if(i-last>=18)gaps.push([last,i]);last=i;}
if(gaps.length!==70)throw Error("hole census");
const both=[...gaps,...gaps.map(([u,v])=>[u+M,v+M])];
for(const [,b] of S)for(const [s] of S){
 let e=s;while(e<b)e+=M;
 if(!both.some(([u,v])=>u>=b&&v<=e))throw Error("short bridge");
}
let a=108115564,b=114977306,cap=0;
if(!S.some(([s,e,j])=>j===4&&e===a)||!S.some(([s,e,j])=>j===2&&s+M===b))throw Error("witness starts");
last=a;
for(let i=a+1;i<=b;i++)if(!bad[i%M]){cap=Math.max(cap,i-last);last=i;}
if(cap!==18||last!==b)throw Error("witness cap");
```
