# The oldest raw parity repairs two coarse Gilbreath seams

This transfers the single extra bit in the [million-edge quartet certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/8ffde6fc83a10b3e18138e1be29041a2b3b0d483/concepts/marked-path-jet-comparison/gilbreath-million-coarse-right-edge-one-repair.md) all the way to one raw half-gap. It also gives a common coarse repair for [Cauchy's genuine local-reset failure](https://github.com/eliottcassidy2000/math/blob/93ac4285196515057c6ac9ae7774fb85027481de/research/cauchy-gilbreath-consecutive-prime-local-reset-fails-at-23857.md).

Number old raw half-gap bits b_j from newest toward oldest, and write e_j for parity of the old right-edge driver at depth j. Since absolute subtraction is XOR in characteristic 2, e_j = XOR(b_i : i a bit-submask of j). On a dyadic address cube the transform is the tensor product of copies of [[1,0],[1,1]]. It is its own inverse: parity counts the intermediate submasks between i and j, namely 2^popcount(j XOR i), which is odd exactly if i=j. Consequently, after reports for old drivers 0 through k-1 (which include their parities),
```
e_k = b_k XOR XOR(e_i : i a proper bit-submask of k).
```
Only one *new raw parity* is needed. If the inherited driver at k is already known binary, this reads its full value. In particular, a candidate new height set {0,2} becomes {1} when e_k=1 and stays {0,2} when e_k=0. Thus the one extra bit is necessary and sufficient for that binary-exit test in the independent band-and-parity model: both successor states of the unseen raw parity are allowed before the bit is given.

## Two actual seams
- At **23,857**, the local thirteen-driver packet leaves 3. The inherited driver at depth 13 can be left in {4,6}; followed by the depth-14 report 3, it sends 3 through {1,3} to {0,2}. The prior exact tape is binary from depth 15 onward. The XOR of the 15 earlier driver bits is zero; the raw half-gap of **23,687 → 23,689** is odd. Thus depth 15 is 1 and every allowed path re-enters the binary set. This transfers the inherited-tail premise; it does not infer it from the local prime packet.
- At **11,116,333**, the 150 coarse drivers also leave {0,2}. The preceding edge's certified binary exit means that its driver at depth 150 is already binary. The XOR over the 15 proper submasks of 150 vanishes. The raw half-gap of **11,113,723 → 11,113,741** is odd, so the depth-150 driver is 1. This removes the only exception in the million-edge quartet certificate *without* revealing the old depth-139 magnitude. The other 5,732,879 ambiguous magnitude reports can all remain coarse.

In either case the inherited binary horizon is essential: a report that an integer is odd does not in general certify its magnitude is 1. Proof of a uniform horizon or a method to recover the remaining quartet reports directly from coarser raw prime data is still missing.

## Archive transfers
- [Divisor-board triangular inversion](https://app.slack.com/archives/C0CR5PHT4LR/p1797710070624509): replace divisor-lattice incidence by Boolean submask incidence. In characteristic two the sign in Möbius inversion disappears.
- [Petersen dodecahedral lift](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd): keep the gluing bit supplied by the larger object, rather than choosing a fresh independent orientation on the truncated patch. Here the retained bit is a raw parity, not a covering invariant.
- [Aliquot binary landing](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c): split landing into an ambient range certificate and an exact arithmetic bit. The congruence read is useful only after the separate binary range has been established.

## Replay
The short local replay checks the two parity inputs and the full reachable seam sets. The inherited binary-horizon premises remain as above.
```js
function fixture(prev,k){
 const flags=new Uint8Array(prev+1);
 for(let p=2;p*p<=prev;p++)if(!flags[p])for(let j=p*p;j<=prev;j+=p)flags[j]=1;
 const ps=[];for(let p=prev;ps.length<k+2;p-=2)if(!flags[p])ps.push(p);
 let b=ps.slice(1).map((p,j)=>(ps[j]-p)/2), z=b.slice(),d=[];
 while(z.length){d.push(z[0]);z=z.slice(1).map((v,j)=>Math.abs(v-z[j]));}
 const known=d.slice(0,-1).reduce((v,w,j)=>v^((j&k)===j?(w&1):0),0);
 if((b[k]&1)^known^(d[k]&1))throw Error("parity identity");
 const end=prev===23833?23857:11116333,report=m=>m<4?[m]:[(m&~3)+(m&1),(m&~3)+2+(m&1)];
 let a=new Set([(end-prev)/2]);
 for(let j=0;j<k;j++)a=new Set([...a].flatMap(u=>report(d[j]).map(v=>Math.abs(u-v))));
 const read=[...a].sort((a,b)=>a-b),after=[...new Set(read.map(u=>Math.abs(u-d[k])))];
 return {prev,k,oldestPair:ps.slice(-2).reverse(),b:b[k],known,dk:d[k],read,after};
}
const r=[fixture(23833,15),fixture(11116307,150)];
console.log(r);
if(r.some(o=>String(o.read)!=="0,2"||String(o.after)!=="1"||o.known!==0||o.dk!==1)||
   r[0].b!==1||r[1].b!==9)throw Error("fixture");
```
