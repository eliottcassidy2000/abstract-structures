# One erasure in the Lucas charge-one lookup

At every width s≥2, **no** fixed or adaptive bank of distinct literal charge-one queries can recover the table after one announced erasure, even with all possible patterns available. If rereads are allowed, width 64 needs exactly **179 fixed reads** for one erasure and **299 fixed reads** for one arbitrary wrong reply. Its one-erasure adaptive optimum is **8**. This extends [Lagrange's clean 120 versus 7](https://github.com/eliottcassidy2000/math/blob/c71085cc6aaf2ab4dfe229ca0d62be8c78110305/research/lagrange-gilbreath-lucas-laminar-fixed-membership-bank.md). It identifies a local table, not a prime half-gap.

The [earlier draft](https://github.com/eliottcassidy2000/abstract-structures/blob/2b614eb7e53b985601d5f65a5105cd8ab926f16b/abstract-concepts/gilbreath-lucas-literal-erasure-recovery-and-weighted-tree.md) misspoke about the singleton anchored at the last one of row a: this window uses the *second* copy. The exact fixed calculation was obtained independently via [Riemann’s packing formula](https://github.com/eliottcassidy2000/math/blob/c3d3996528c0e540811ab7b0e0f8fe43dddc9471/research/riemann-gilbreath-laminar-fixed-fault-budgets.md).

## One uniquely distinguishing pattern at every width

Let P be the least dyadic integer ≥s. For s>P/2+1, set a=P−s+1, so 1≤a<P/2. The Lucas row with address a+P is two translated copies of row a, at separation P, with endpoints of the two supports closest at a and P. Any width-s window meeting both supports must start exactly at a, since P−a=s−1. Its support consists of the two endpoints alone. Every window meeting just one copy is identical to a padded row-a window, and every row-a window occurs using one of the two copies. Use the first copy unless the window starts exactly at a; in that case use the last copy, which has no subsequent copy. Row a itself cannot produce the two endpoints because its diameter is less than s−1. When s=P/2+1 use rows 0 and P/2 instead; the same proof uses two individual ones. This also handles s=2.

A charge-one report is exactly one of these nonzero patterns, so the two distinct tables disagree on exactly **one** literal query. Without a reread, erase that query whenever it is asked. The two possible true tables then have identical transcripts, even with feedback. At width 64 the witness addresses are 1 and 65. For adaptive rereads, repeating only an erased query gives the clean bound plus one; an adversary can erase the first query and then the original counting lower bound still applies.

## Exact fixed banks with rereads

Use Lagrange's laminar family of nonempty nonuniversal yes-sets on the distinct tables. Inclusion makes a rooted tree after adjoining the whole universe as root. Each distinct answer signature marks exactly one vertex: it is the least selected universe node containing that table when the entire yes-set family is present. No node can have two marks. Each query is now the edge from its yes-set to the parent; a query asked w times gives that edge weight w. The Hamming distance of two answer records is exactly the weighted tree distance between their marked vertices.

For required distance k it suffices to allow edge weights 0…k; larger weights can be clipped without violating any path constraint. On each subtree minimize total edge weight for each capped distance 0…k to its nearest marked vertex. When merging two child sides through a node, the nearest marks form the shortest cross pair, so their distances must sum to at least k. That is the only new condition. This yields an exact finite DP with time linear in the number of yes-sets for each fixed k. For k=1,2,3,4 the width-64 optima are 120,179,299,358. Here k=2 allows one announced erasure and k=3 corrects one unannounced wrong reply. The computation uses 183 nodes including the root, and verifies the clean optimum as well.

```js
function run(s){
 let P=1<<Math.ceil(Math.log2(s)), A=2*P, M=new Map(), rows=[];
 for(let j=0;j<A;j++){
 let S=new Set();
 for(let k=0;k<j+s;k++){
 let w=0n;for(let i=Math.max(0,k-j);i<Math.min(s,k+1);i++)if(((k-i)&j)===k-i)w|=1n<<BigInt(i);
 if(w)S.add(w);
 }
 for(let w of S)M.set(w,(M.get(w)||0n)|(1n<<BigInt(j)));
 rows.push(S);
 }
 let labels=[];outer:for(let j=0;j<A;j++){
 for(let a of labels)if(rows[a].size===rows[j].size&&[...rows[a]].every(w=>rows[j].has(w)))continue outer;
 labels.push(j)}
 const counts=new Map();
 for(let code of M.values()){
   let f=0n;labels.forEach((j,k)=>{if(code&(1n<<BigInt(j)))f|=1n<<BigInt(k)});
   if(f)counts.set(f,(counts.get(f)||0)+1);
 }

 const n=labels.length,U=(1n<<BigInt(n))-1n;
 const all=[U,...Array.from(counts.keys()).filter(x=>x!==U)];
 const pc=(x)=>{let k=0;for(;x;x&=x-1n)k++;return k};all.sort((a,b)=>pc(b)-pc(a));
 const ch=Array.from({length:all.length},()=>[]);for(let j=1;j<all.length;j++){
 let i=j-1;while((all[j]&all[i])!==all[j])i--;ch[i].push(j)}
 let flags=all.map((a,i)=>pc(a^ch[i].reduce((x,c)=>x|all[c],0n)));
 if(flags.some(x=>x>1)||flags.reduce((a,b)=>a+b,0)!==n)throw Error('flag');
 function test(k){
 const sol=new Array(all.length);
 for(let i=all.length-1;i>=0;i--){
   let row=Array(k+1).fill(Infinity);row[flags[i]?0:k]=0;
   for(let c of ch[i]){
    let r2=Array(k+1).fill(Infinity);
    for(let a=0;a<=k;a++)for(let b=0;b<=k;b++)for(let d=0;d<=k;d++){
      let h=Math.min(k,b+d);if(a+h<k)continue;
      let x=Math.min(a,h);r2[x]=Math.min(r2[x],row[a]+sol[c][b]+d);
    }row=r2;
   }sol[i]=row;
 }return Math.min(...sol[0])
 }
 return [s,n,all.length,...[1,2,3,4].map(test)];
}
const row=run(64);
if(String(row)!=="64,121,183,120,179,299,358")throw Error(row);
console.log(row);
```

## Three separate archive connections

- [Tournament persistence and independence tests](https://github.com/eliottcassidy2000/math/blob/530d156ee092372c3303c0571c6a6ef2163efb53/04-computation/tropical_matroid_tournament.py): a filtration can appear redundant until a specific dependency disappears. Here the two close tables force the exact missing observation; merely counting all remaining queries cannot show robustness.
- [Zeckendorf and the summand graph](https://github.com/eliottcassidy2000/math/blob/892678d380afefece009d99b39445e2add9cb201/07-reflections/summand-graph-fermat-zeckendorf.md): the archived reset marks motivate distinguishing seam-spanning from interior patterns. In the proof the extreme gap has width exactly s−1, admitting one seam view and no second one.
- [Pochhammer and central-binomial tournament fibers](https://github.com/eliottcassidy2000/math/blob/ac1292e697bbc45030b757821c31456e60733068/04-computation/pochhammer_merge_s196.py): fiber sizes can be compressed while losing distinctions within the fibers. Here quotienting literal queries by yes-set is valid only because a kept edge is given the number of times it is read; forgetting the weight would give a wrong fault budget.
