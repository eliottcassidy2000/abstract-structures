# The guard saturation threshold jumps to four, but is not monotone under extension

In this shape-level problem, every skipped odd address must receive k different odd-prime divisibility guards. The [cap-seven saturation census](https://github.com/eliottcassidy2000/abstract-structures/blob/1813121376c8b6b326cb12e8a690144529804467/abstract-concepts/gilbreath-cap-seven-all-47-guard-saturation-thresholds.md) never needed k>3 before all small primes could operate at their individual capacities. That ceiling does not survive the next two gap caps.

Use the maximal run words from the [cap-eight/nine ceiling ladder](https://github.com/eliottcassidy2000/math/blob/cef8aa22e7d8ef238b5d8f4ed75e25c32af221d2/research/gauss-gilbreath-half-gap-ceiling-ladder-seven-eight-nine.md). Each of the two maximal words below is unique up to reversal at its cap.

| Cap | Length | Span | Holes | First saturated k | Minimum odd-prime count for k≥4 | Cutoff for k≥4 |
|--:|--:|--:|--:|--:|:--|:--|
| 8 | 27 | 312 | 126 | 4 | 126k−196 | (126k−231)-th prime above 156 |
| 9 | 28 | 330 | 134 | 4 | 134k−212 | (134k−249)-th prime above 165 |

At k=4 the counts/cutoffs are 308/2039 and 324/2153. On both forward words, each of primes 3, 5, 7, 11 must choose a class covering offset **304** if it is to operate at its individual maximum. Any joint choice reaching all maxima therefore forces load at least four; the replay verifies a simultaneous load-four choice. All four masks have size >1, so that lower bound also applies to the count-saving objective. The cap-nine word adds 9 at the end; this preserves the obstruction at +304 and adds another forced fourfold obstruction at +214, involving 3, 5, 17, 19.

But appending one legal gap can change saturation in **either direction**, even staying at cap eight:
* `373215181518762678487848123` has saturation 4. Append 7 and it drops to 3.
* `487815181518762678487848123` has saturation 3. Prepend 8 and it rises to 4.

Both are genuine extensions in the wheel run catalog, not claims about actual consecutive primes. The reason monotonicity fails is that the small-prime objective itself changes: adding marks changes which residue class is individually maximal, and changes which primes count as small. These are CRT feasibility certificates, not existence of prime runs.

## Replay

For each odd prime p ≤ H/2 retain just its largest marked-safe hole masks. Choose one at each prime with capacity k per hole. The same test omitting size-one colors supplies the count-saving objective. Beyond H/2 all guards are freely assignable singletons, so the affine count and prime-index formulas follow exactly as in the earlier atlas card.

```js
const P=Array.from({length:350},(_,p)=>p).filter(p=>p>2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,j)=>j+2).every(d=>p%d));
function one(w){
 const Z=[0];for(const g of w)Z.push(Z.at(-1)+2*+g);const H=Z.at(-1),B=Array.from({length:H/2-1},(_,i)=>2*i+2).filter(b=>!Z.includes(b));
 const C=P.filter(p=>2*p<=H).map(p=>{const G=Array.from({length:p},(_,r)=>r).filter(r=>Z.every(b=>b%p!==r)).map(r=>[p,r,B.filter(b=>b%p===r)]),m=Math.max(...G.map(x=>x[2].length));return m?G.filter(x=>x[2].length===m):[];}).filter(x=>x.length).sort((a,b)=>a.length-b.length);
 const tot=C.reduce((s,x)=>s+x[0][2].length,0);
 const hit=new Map(B.map(b=>[b,0]));
 function solve(k,colors){
  let nodes=0;
  function go(i,T){
   nodes++;if(i===colors.length)return T;
   for(const [p,r,a] of colors[i]){
     if(a.some(b=>hit.get(b)===k))continue;
     for(const b of a)hit.set(b,hit.get(b)+1);
     const t=go(i+1,[...T,[p,r]]);
     for(const b of a)hit.set(b,hit.get(b)-1);
     if(t)return t;
   }
   return null;
  }
  return [go(0,[]),nodes];
 }
 let K=0,S;
 for(let k=Math.ceil(tot/B.length);k<=C.length;k++){let [t,n]=solve(k,C);if(t){K=k;S=t;break;}}
 let Kc=0,Sc;const D=C.filter(x=>x[0][2].length>1);
 for(let k=Math.ceil(D.reduce((s,x)=>s+x[0][2].length,0)/B.length);k<=D.length;k++){let [t,n]=solve(k,D);if(t){Kc=k;Sc=t;break;}}
 return {w,H,h:B.length,K,Kc,cap:tot,saving:tot-C.length,S,Sc};
}
for(const [w,expect] of [["373218487848762678151815187848",[4,4,231,196]],["3732184878487626781518151878489",[4,4,249,212]],["373215181518762678487848123",[4,4,182,153]],["3732151815187626784878481237",[3,3,194,163]],["487815181518762678487848123",[3,3,202,170]],["8487815181518762678487848123",[4,4,215,182]]]){
  const x=one(w);
  if(JSON.stringify([x.K,x.Kc,x.cap,x.saving])!==JSON.stringify(expect))throw Error(w);
  console.log(x);
}
```
