# A marked Rule 90 read: trade twelve binary slots for seven and one named bit

In the cap-14 mode-2 [endpoint-mark census](https://github.com/eliottcassidy2000/math/blob/a6d94aaf0b8d36e40bf5ecdd27576562cf24fcb2/research/gilbreath_cap14_rule90_endpoint_marks_and_57_addresses_20261214.md), the 58-label bank needs twelve adjacent binary reads if all reads are from one unmarked row. Allow one extra bit of the original integer word. Then the exact minimum width is **seven**: a depth-44 block starting at offset 3 has fibers of size at most two, and no six-slot row block has this property. The analogous optimal widths are **ten** at 57 labels with one bit and **eleven** at 56 labels with a trit. Here binary rows begin with half-gap parity at depth 0; offsets and gap indices are zero based.

At 57 labels the optimal 10-slot block (depth 44, offset 1) leaves 152 singleton and 24 doubleton fibers. The existing fixed endpoint XOR works with the full top, but fails on every 10-slot block, including this one. For this optimal block a single output bit can instead be the XOR of the **second bits of the half-gaps** (bit index 1 of the half-gap, or bit index 2 of the full gap) at gap indices {0,6,9,46,49,55}. Six is minimal among XORs of this type for that block. These are three reflection-paired duads. This is a physical checksum rather than a rank assignment to a shape dictionary; its price is six raw gap reads for one retained bit. The claims of minimum width allow arbitrary supplementary letters, so they don't presuppose any particular checksum or number of raw accesses.

## Proof by finite certificates

Use the shapes() function from the [pinned admissibility replay](https://github.com/eliottcassidy2000/math/blob/5a5ea087af130f921968ca65b379fc2b540bea63/research/replay_gilbreath_cap14_rule90_endpoint_marks_20261214.js) (the prefix before const expect). For a given projection the smallest sufficient auxiliary alphabet is its maximum fiber size: distinct labels in one fiber must be different, and their within-fiber ranks always suffice. Enumerate the whole row blocks and record the shortest attaining each alphabet budget. For the physical bit, each raw second half-gap bit is a 24-bit vector marking the collision pairs it splits. An XOR resolves every pair exactly when the corresponding vectors sum to all ones. Breadth-first search on the vector space gives the minimum number of taps. Keeping individual marked duads is critical: a scalar parity count would not identify which collision was resolved.

```js
const C=shapes();
const budgets={56:3,57:2,58:2};let pairs,endpointOK=0;
function fibers(rows,k,j){
 const F=new Map;
 for(let i=0;i<rows.length;i++){
  const w=rows[i].slice(j,j+k).join('');
  if(!F.has(w))F.set(w,[]);F.get(w).push(i);
 }
 return [...F.values()];
}
for(const n of [56,57,58]){
 const G=C[n].map(s=>s.slice(1).map((x,i)=>x-s[i]));
 let T=G.map(g=>g.map(x=>(x>>1)&1)),best=null;
 for(let d=0;T[0].length;d++,T=T.map(r=>r.slice(1).map((x,i)=>x^r[i]))){
  for(let k=0;k<=Math.min(T[0].length,best?.[0]??Infinity);k++)for(let j=0;j+k<=T[0].length;j++){
   const F=fibers(T,k,j);if(F.some(f=>f.length>budgets[n]))continue;
   if(n===57&&k===10&&F.filter(f=>f.length===2).every(([a,b])=>((G[a][0]^G[b][0]^G[a].at(-1)^G[b].at(-1))>>2)&1))endpointOK++;
   if(!best||k<best[0]||k===best[0]&&d>best[1])best=[k,d,j];
   if(n===57&&k===10&&d===44&&j===1)pairs=F.filter(f=>f.length===2).map(([a,b])=>[G[a],G[b]]);
  }
 }
 const expected={56:[11,43,0],57:[10,44,1],58:[7,44,3]};
 if(best.join()!==expected[n].join())throw Error('block optimum');
}
if(endpointOK||pairs.length!==24)throw Error('endpoints/fibers');
const V=pairs[0][0].map((_,i)=>pairs.reduce((s,[a,b],j)=>s|((((a[i]^b[i])>>2)&1)<<j),0));
const target=(1<<pairs.length)-1,taps=[0,6,9,46,49,55];
if(taps.reduce((s,i)=>s^V[i],0)!==target)throw Error('six tap witness');
const seen=new Set([0]);let layer=[0];for(let k=1;k<=5;k++){
 const L=[];for(const x of layer)for(const v of V){const y=x^v;if(!seen.has(y)){seen.add(y);L.push(y);}}
 if(seen.has(target))throw Error('shorter checksum');layer=L;
}
console.log({budgets, pairs:pairs.length, taps});
```

Rule 90 here recovers relative capped shapes; it predicts neither an absolute wheel address nor the prime-2 wall. The broader pattern is the marked four-vertex XOR distinction repeated across three named duads: the available output alphabet and the cost of producing a useful bit are separate.
