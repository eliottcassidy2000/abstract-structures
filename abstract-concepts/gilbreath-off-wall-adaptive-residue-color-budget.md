# Gilbreath: sparse adaptive colors off the wall

The earlier [sibling-toll replay](https://github.com/eliottcassidy2000/abstract-structures/blob/67f8caffc02bf1f1275035c6d1fdc221cf08fe44/abstract-concepts/gilbreath-residue-colored-sibling-toll-path-observer.md) read measured mod-8 colors everywhere, including at the wall it was bounding. [Riemann's reverse pass](https://github.com/eliottcassidy2000/math/blob/f1f77999016cc4a52858fd1dca8a19dfa1fd3aac/research/riemann-gilbreath-sibling-observer-dual-source-read-minimum.md) lowered the number of named source magnitudes. The different objective here is to forbid any measured higher wall color and cut the extra **interior** color budget.

Start with each true source half-gap as an upper bound and just its parity as the lower bound (do not copy the upper bound to the lower state). The complete parity triangle is free once the source parities are given: it follows the staggered Rule 90 recurrence. Given parent intervals [l,u] and [L,U], the child absolute difference lies in

    [ max(0,l−U,L−u), max(u−L,U−l) ].

Round both endpoints inward to the known residue class. Off the wall, request the next residue bit only when the rounded interval is still non-singleton, stopping at a fixed modulus cap. No replies above parity are read at the wall. Induction proves inclusion, hence an upper bound of one certifies the boundary step. This interval observer holds for every nonnegative integer starting row, not just primes. The initial upper bounds in the main run are deliberately stronger than a uniform cap, so it does not supersede the reverse pass's 222-source orientation test.

On the same 8,192 measured gaps, all later 8,191 wall entries are certified at modulus cap 8, with exactly **2,591,087** extra off-wall bits. Sending both extra bits at all 33,542,145 off-wall cells would cost 67,084,290, so this uses about 3.86% of that higher-color budget. With cap 4, the same adaptive policy spends more because early ambiguities propagate instead of resolving; it certifies only 3,092 walls. With the much weaker source upper bound 36 everywhere, cap 8 gives zero wall certifications, exposing just how much the named source upper bounds matter. The interior higher colors here are supplied by the original measured fold, never by a theorem on primes.

```js
const results=(()=>{
const K=8192,p=[];for(let n=2;p.length<K+2;n++)if(p.every(q=>q*q>n||n%q))p.push(n);
const base=Int16Array.from(p.slice(2).map((x,i)=>(x-p[i+1])/2));
function run(M,mode){
 const v=base.slice(),U=mode===1?base.map(x=>36-((36-x)&1)):base.slice(),L=base.map(x=>x&1);
 let certified=0,firstMiss=0,bits=0,maxWall=0;
 for(let t=1;t<K;t++)for(let i=0;i<K-t;i++){
   const x=v[i],y=v[i+1],h=Math.abs(x-y);
   let hi=Math.max(U[i]-L[i+1],U[i+1]-L[i]);
   let lo=Math.max(0,L[i]-U[i+1],L[i+1]-U[i]);
   hi-=((hi-h)&1);lo+=((h-lo)&1);
   if(i)for(let m=4;m<=M&&hi>lo;m*=2){
     bits++;hi-=((hi-h)&(m-1));lo+=((h-lo)&(m-1));
   }
   if(hi<h||lo>h)throw Error([t,i,hi,lo,h]);
   U[i]=hi;L[i]=lo;v[i]=h;
   if(!i){
     if(hi<=1)certified++;
     else if(!firstMiss)firstMiss=t;
     maxWall=Math.max(maxWall,hi);
   }
 }
 return {M,mode,certified,firstMiss,bits,maxWall};
}
return [run(2,0),run(4,0),run(8,0),run(8,1),run(16,1)];
})();
const expected=[{"M":2,"mode":0,"certified":11,"firstMiss":8,"bits":0,"maxWall":33},{"M":4,"mode":0,"certified":3092,"firstMiss":173,"bits":25999375,"maxWall":13},{"M":8,"mode":0,"certified":8191,"firstMiss":0,"bits":2591087,"maxWall":1},{"M":8,"mode":1,"certified":0,"firstMiss":1,"bits":67080383,"maxWall":34},{"M":16,"mode":1,"certified":375,"firstMiss":1,"bits":92462788,"maxWall":34}];
if(JSON.stringify(results)!==JSON.stringify(expected))throw Error("replay mismatch");
console.log(results);
```

Archive lenses: [the 8–9 Ferrers fork](https://github.com/eliottcassidy2000/math/blob/51756038056b69ff9fe603df4976a88d392824a8/05-knowledge/results/squaresum_ferrers_routed_zeckendorf_fork_20261209.md) reads a carry only where the cheap phase chart needs one; [the frieze score recovery](https://github.com/eliottcassidy2000/math/blob/51756038056b69ff9fe603df4976a88d392824a8/research/m3c-frieze-tournament-simplex-exact-score-recovery.md) separates a sign projection from the additive margin; [hypergraph orbit enumeration](https://github.com/eliottcassidy2000/math/blob/dc29df04e3e5993ca0493e041e1c65d89a67c530/04-computation/k_uniform_hypergraph_enum.py) illustrates why counts after forgetting marks cannot reconstruct named probes. Here it is the live interval and the named coordinate that determine if a new bit is useful, not an unmarked tally of orange cells.
