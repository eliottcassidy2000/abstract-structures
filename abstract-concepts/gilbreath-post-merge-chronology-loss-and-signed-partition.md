# Exact chronology loss after a terminal shelf merge

Read the [prime-subsequence merge obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/2f2da3974109449eb024d38551b942d04a7e492a/abstract-concepts/gilbreath-prime-subsequence-merge-without-binary-apex.md), [Hadamard’s ordered cooling deadlines](https://github.com/eliottcassidy2000/math/commit/9455c4b1dd5cf3088827af9ae12b6cfc5c8f59fc), [Riemann’s four-omission example](https://github.com/eliottcassidy2000/math/commit/e200ff1bc1571dc48f6d3cdd71312334ca671792), and the [uniform-entrance Euclidean cooling](https://github.com/eliottcassidy2000/abstract-structures/blob/d02fbbe48292be522cbacea9cea9ad5aa3f6a904/abstract-concepts/gilbreath-good-block-euclidean-cooling.md). The latter addresses a whole shelf and chosen drivers. Here the common section is already a single height, and the task is to distinguish what its **given multiset** permits from what its **actual chronology** delivers.

## Fixed ordering of hot drivers: exact unit-tick slack

Let y be the terminal height from the merged height x after running just the drivers greater than one in their original order. Let R be the number of original 1-drivers; zeros do nothing. Among all placements of those R ones that preserve the hot-driver order, the minimum terminal height is
```
max(y−R, (y+R) mod 2).
```
Absolute folds are 1-Lipschitz and insertion of F_1 changes its input by exactly one, so moving from the stripped tape to the full tape by insertion changes the endpoint by at most R. Every endpoint has parity (y+R) mod 2. Saving all the ones for the end attains both bounds simultaneously: decrement until binary, then toggle. Thus the existence of some successful chronology requires exactly y≤R+1, but this does not decide the actual chronology.

There is an exact way to bill wasted units. Insert the original ones one at a time (for definiteness in chronological order), replaying the suffix from each insertion. Adjacent integers stay adjacent under integer folds: every insertion changes the terminal height by exactly +1 or −1. The sign changes whenever the common driver reflects that pair; this can be read by retaining the ordered pair, not just its XOR. With actual final height z, exactly (R+z−y)/2 of the insertions in this comparison were harmful, independent of the comparison order (the identities of harmful insertions can depend on it).

**The two visible skipped-prime failures have the same post-merge chronology.** In the subsequence ending at 53, the merge is at tick 1; in the four-omission subsequence ending at 79, it is at tick 5. Both enter at 1 and, deleting neutral zeros, both then read precisely `1,4,1,1`. Their stripped hot tape ends at 3 and they have three unit ticks; a binary final value is permitted, but actual time order produces 2. Exactly one unit tick is harmful in the insertion ledger. In fact, with this multiset and starting height 1, the only successful placement of the hot fold puts 4 before **all** three ones.

## Free ordering of all drivers: exact signed partition

For a fixed initial height x and nonnegative drivers c_1,…,c_n, the minimum terminal height over **all permutations** is precisely
```
min over signs ε_i∈{−1,+1} of |x+Σ ε_i c_i|.
```
One inequality follows by expanding the nested absolute values with their actual signs and absorbing the global sign into the choices; zeros may be dropped. For the converse fix a minimizing signed partition and keep its unnormalized running signed sum, initially x. Whenever it is nonzero, take an unused driver from the sign opposite to the running sum, breaking ties arbitrarily. The absolute running sum is then exactly the physical folded state. If the process got stuck, the nonzero running sum and every remaining positive driver would have the same sign, making the final discrepancy strictly larger than every remaining driver. Flipping any one of those still-unused signs would strictly improve the minimizing partition, impossible. Thus this is a constructive optimal order. Equivalently, a nearly balanced partition is the exact unordered obstruction to binary output at the apex; the fixed prime order can fail even when such a partition exists.

This is not a license to permute prime gaps: changing the order of a right-edge driver generally changes the neighboring cone and need not be physically realizable. It separates an arithmetic failure of available mass from a chronological failure of even the optimal signed budget. The archive’s [dyadic donor deadlines](https://github.com/eliottcassidy2000/math/blob/bede7609a6a0d27941fcb95edd4500da379a8fbb/01-canon/theorems/THM-3343-shifted-donor-rotation-bisects-exactly-the-dyadic-annuli.md) similarly retain whether a repair arrives before a marked deadline rather than merely whether it exists.

## Replay

Checked 10,000 small multisets against all permutations, including zero, repeated drivers, and nonzero initial heights; also tested the unit-tick formula with randomized interleavings.

```js
const fold=(x,a)=>a.reduce((y,v)=>Math.abs(y-v),x);
function plan(x,A){
 const a=A.filter(Boolean);let val=Infinity,mask=0;
 for(let m=0;m<2**a.length;m++){
  let y=x;for(let i=0;i<a.length;i++)y+=(m>>i&1)?a[i]:-a[i];
  if(Math.abs(y)<val){val=Math.abs(y);mask=m;}
 }
 const bins=[[],[]];a.forEach((v,i)=>bins[mask>>i&1].push(v));
 let s=x, order=[];
 while(bins[0].length||bins[1].length){
  const j=s===0?+!bins[0].length:+(s<0);
  if(!bins[j].length)throw Error("optimal partition got stuck");
  const v=bins[j].pop(); s+=j?v:-v;order.push(v);
 }
 if(fold(x,order)!==val)throw Error("greedy replay");return val;
}
function exactOrder(x,a){
 if(!a.length)return x;
 let z=Infinity;
 for(let i=0;i<a.length;i++)z=Math.min(z,exactOrder(Math.abs(x-a[i]),a.filter((_,j)=>i!==j)));
 return z;
}
let pr=5167;
const next=n=>((pr=(Math.imul(pr,1664525)+1013904223)>>>0)>>>9)%n;
for(let t=0;t<10000;t++){
 const x=next(25),a=Array.from({length:next(7)},()=>next(16));
 if(plan(x,a)!==exactOrder(x,a))throw Error([x,a]);
 const w=a.flatMap(v=>[v,...Array(next(4)).fill(1)]);
 const y=fold(x,w.filter(v=>v>1)),R=w.filter(v=>v===1).length;
 const low=Math.max(y-R,(y+R)&1);
 if(fold(x,w)<low||fold(y,Array(R).fill(1))!==low)throw Error("unit ledger");
}

```
