# No two- or three-tile exchanges at any 3617 prefix ratio

This is a statement about the finite width-eight wheel, not the consecutive-prime array. For every ratio with nonzero canonical mark, restore the canonical prefix tile and start from the corresponding 452-tile coset. Keep that restored tile fixed. **No exchange of exactly two or three coset tiles for foreign tiles gives another 451-arm cover at any ratio.** The [known one-tile list](https://github.com/eliottcassidy2000/math/blob/772a94c17befc68976c9760e70d3dd0a9cc96c00/research/gilbreath-width-eight-one-tile-exchanges-complete-rational-list.md) is independently reproduced: c=2747, 1878 replaced by 939. This complements [full uniqueness at c=1](https://github.com/eliottcassidy2000/math/blob/ee7c523bc92c4f383b1c50dbb0f57fab84420555/research/gilbreath-3617-equal-ratio-full-minimum-uniqueness.md) and is different from [adding more foreign tiles than were deleted](https://github.com/eliottcassidy2000/math/blob/41e3ca8907883fb9d4597d5311cad5e973e4738f/research/gilbreath-3617-exact-one-two-three-deletion-repairs.md).

## Exact price of moving the prefix itself

Let F be the eight extra cells of the equal-ratio prefix, and H the holes left by the exchange after restoring the canonical tile. With genuinely arbitrary extra positions, the minimum total number needed is |H|. The number of new positions needed relative to F is |H outside F|.

| Exchanged tiles | Fewest holes without the extra prefix | Fewest new extra positions versus equal ratio | Number of eight-cell prefixes at that minimum |
|---:|---:|---:|---:|
| 1 | 4 | 3 | 210 |
| 2 | 6 | 5 | 105 |
| 3 | 9 | 8 if allowed at least nine extras | 0 |

For one or two exchanges a minimum budget of moved cells is attained by keeping all F∩H and enough other old sites to keep the total at eight. Three exchanges cannot work even if all eight extra sites are relocated. For a concrete six-hole witness remove reference coordinates 6 and 12 and insert foreign marks (type, lane-zero address) (1,15) and (5,12). The sole already covered hole is (7,6). For the four-hole sharpness example, remove 57 and insert (5,57). Direct multiplication verifies the four missing nonzero residues {3568,562,2346,2957}; the certificate that no bank with one to three holes exists is a separate [free-hole result](https://github.com/eliottcassidy2000/math/blob/f6f31f8bf7d4b279df32e5beb87de05a9cb8436e/research/fermat-gilbreath-3617-free-three-hole-wheel-rigidity.md). Neither classifies arbitrary banks leaving exactly four holes.

## Replay method

Use base 3 and sorted log stencil E by residue modulo 8. The reference address (j,x) has log log(−6)+E[j]+8x; lane arithmetic is modulo 452. A foreign type i with lane-zero address u hits lane j at u plus (E[(j−i+7) mod 8]−E[j]−E[7−i])/8. If X is the set of deleted references, only the 8|X| cells in their tiles matter. Record by bitmask exactly which of these each invader hits. For k=1,2,3 one invader can hit at most 4,5,6 of these cells respectively: take the top k multiplicities of its shift values. In particular if two exchanges are to give at most eight holes, each invader must hit at least three cells. For triples it is enough to scan those giving at most ten holes, since at most three original extra cells can lie in H (the second coordinates of the eight named F sites are all distinct). A tile in a scanned triple can then be omitted from the option list if it hits fewer than two cells.

Translations only change the physical prefix contacts, not the relative cover masks. Put two removed coordinates at cyclic separation at most half a turn, or put the first of three immediately after a longest cyclic gap; then translate and enforce that coordinate zero is never deleted. Missing bitmasks distinguish actual addresses, not just hit counts. The one-swap arithmetic census separately rules out the zero-contact case by checking whether a ratio can cover an entire removed reference tile from its eight extra sites.

For the actual ratios c, rescale each canonical tile to −6. In negated coordinates the eight extra sites are 6[(8+j)c+40+floor(j/2)]/(c+5), j=1,…,8. A candidate works iff its hole set is contained in these sites. This leaves exactly the known one-tile exchange. In particular the five-move hypothetical two-tile variants cannot be reached merely by changing the actual prefix ratio.

```js

const N=452, E=[0,1,18,19,36,2085,54,2055], F=[[],[367],[307,450,300],[57],[],[],[122,327],[6]];
const mod=x=>(x%N+N)%N;
const S=Array.from({length:7},(_,i)=>E.map((e,j)=>mod((E[(j-i+7)%8]-e-E[7-i])/8)));
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function solve(k){
 const capH=[0,8,8,10][k], minCover=8*k-capH, M=[0,4,6,9][k];
 let best=8*k, bestNew=8+1, minPlans=[];
 function sample(xs){
  const s0=xs[1]||0,s1=xs[2]||0;
  if(k===3&&N-s1<Math.max(s0,s1-s0))return;
  const choices=[];
  let cap=0;
  for(let i=0;i<7;i++){
   const hits=new Map();
   for(let j=0;j<8;j++)for(let l=0;l<k;l++){
    const u=mod(xs[l]-S[i][j]);hits.set(u,(hits.get(u)||0)|(1<<(k*j+l)));
   }
   for(const p of hits.values())cap=Math.max(cap,pop(p));
   for(const [u,p] of hits){const w=pop(p);if(w>=Math.max(1,minCover-(k-1)*[0,4,5,6][k]))choices.push([i,u,p,w]);}
  }
  if(cap>[0,4,5,6][k])throw Error('bound');
  choices.sort((a,b)=>b[3]-a[3]);if(choices.length<k)return;
  const W=(1<<(8*k))-1, picked=[];
  function rec(i,m){
   const n=picked.length;
   if(n===k){
    const H=W^m, missing=pop(H);
    if(missing>capH)return;
    if(missing<best)best=missing;
    for(let x=1;x<N;x++){
     const rows=xs.map(t=>mod(x+t));
     if(rows.includes(0)||k===2&&s0===N/2&&x>rows[1])continue;
     const holes=[];
     for(let j=0;j<8*k;j++)if(H>>j&1)holes.push([Math.floor(j/k),rows[j%k]]);
     if(k<3)accept(k,rows,picked.map(y=>[y[0],mod(y[1]+x)]),holes);
     const z=holes.filter(([j,h])=>!F[j].includes(h));
     if(z.length<bestNew){bestNew=z.length;minPlans=[];}
     if(z.length===bestNew)minPlans.push([rows,picked.map(y=>[y[0],mod(y[1]+x)]),holes,z]);
    }
    return;
   }
   if(choices.length-i<k-n||pop(m)+(k-n)*choices[i][3]<minCover)return;
   for(let t=i;t<=choices.length-(k-n);t++){
    const a=choices[t];if(pop(m)+(k-n)*a[3]<minCover)break;
    picked.push(a);rec(t+1,m|a[2]);picked.pop();
   }
  }
  rec(0,0);
 }
 if(k===1)sample([0]);
 if(k===2)for(let d=1;d<=N/2;d++)sample([0,d]);
 if(k===3)for(let d=1;d<N-1;d++)for(let e=d+1;e<N;e++)sample([0,d,e]);
 return {best,bestNew,minPlans};
}

const p=3617, abs=[49,51,52,54,55,57,58,60], T=Array.from({length:8},(_,i)=>[9+i,40+Math.floor((i+1)/2)]), modp=x=>(x%p+p)%p;
function power(a,n){let r=1;for(a=modp(a);n;n>>=1,a=a*a%p)if(n&1)r=r*a%p;return r;}
function normal(c){return T.map(([a,b])=>modp(6*(a*c+b)*power(c+5,p-2)));}

const prefByCell=Array.from({length:3617},()=>new Set()), pref=new Map();
for(let c=0;c<3617;c++)if(c!==3617-5){const W=new Set(normal(c));pref.set(c,W);for(const y of W)prefByCell[y].add(c);}
const AN=[];for(let x=1,i=0;i<3616;i++,x=x*3%3617)AN.push(x);
const L=AN.indexOf(3611);
let ratios={};
function accept(k,X,Y,H){const A=H.map(([j,x])=>3617-AN[(L+E[j]+8*x)%3616]).sort((a,b)=>prefByCell[a].size-prefByCell[b].size);if(!A.length)throw Error('bare tiling');
 for(const c of prefByCell[A[0]])if(A.every(z=>pref.get(c).has(z)))(ratios[c]??=[]).push({k,X,Y,H,A});
}


for(const W of pref.values())if(W.size===8){
 for(let x=1;x<N;x++)if(E.every(e=>W.has(3617-AN[(L+e+8*x)%3616])))throw Error('complete absent tile');
}
const r=[1,2,3].map(solve);
if(r.map(x=>x.best).join()!=='4,6,9'||r.map(x=>x.bestNew).join()!=='3,5,8'||r.slice(0,2).map(x=>x.minPlans.length).join()!=='6,5') throw Error(JSON.stringify(r.map(x=>[x.best,x.bestNew,x.minPlans.length])));

const signatures=r.slice(0,2).map((v,k)=>{
 const C=new Set();
 for(const [X,Y,H,z] of v.minPlans){
 const safe=F.flatMap((points,j)=>points.filter(x=>!H.some(([l,q])=>j===l&&x===q)).map(x=>[j,x]));
 const key=x=>x.map(([j,q])=>j*N+q).sort((a,b)=>a-b).join();
 function sets(i,drop){
 if(drop.length===z.length){C.add(key([...F.flatMap((points,j)=>points.map(x=>[j,x])).filter(y=>!drop.includes(y.toString())),...z]));return;}
 for(let j=i;j<=safe.length-(z.length-drop.length);j++)sets(j+1,drop.concat(safe[j].toString()));
 }
 sets(0,[]);
 }return C.size;
});
if(signatures.join()!=='210,105')throw Error(JSON.stringify(signatures));

if(JSON.stringify(Object.entries(ratios).map(([c,w])=>[c,w.map(t=>[t.k,t.X,t.Y])]))!=='[["2747",[[1,[296],[[5,296]]]]]]')throw Error('actual-ratio census');
console.log(r.map(x=>[x.best,x.bestNew]),signatures,JSON.stringify(ratios));
```

## Archive transfers

- [Tournament cooperative game](https://github.com/eliottcassidy2000/math/blob/95716c461268250532b77d445255fd98ac6c785b/07-reflections/tournaments-as-n-person-games.md): its grand total does not encode coalition inequalities. Likewise total contacts do not encode the union that an exchange actually covers; retain the support mask.
- [Farey/rotation resonance](https://github.com/eliottcassidy2000/math/blob/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74/05-knowledge/hypotheses/HYP-3550-cut-prefix-resonance-structure-cracked.md): keep the gaps between actual sites before taking a quotient. Here translate a triple only after marking its largest cyclic gap, then restore the absolute address for the prefix test; no claim of channel independence.
- [Twisted root algebra conductor](https://github.com/eliottcassidy2000/math/blob/07695d3952a73da55f0e5edf5e986174a229f634/01-canon/theorems/THM-4772-twisted-root-algebras-over-normal-bases-square-root-ideals-mixed-reduced-roots-port-classes-and-the-conductor-valuation-matrix.md): a valuation maximum over named components can differ from aggregate degree. The wheel analogy is the union of actual missing cells, rather than the sum of separate tile losses. It does not provide a descent or height theorem.
