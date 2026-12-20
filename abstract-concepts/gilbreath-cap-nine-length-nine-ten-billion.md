# Consecutive cap-nine Gilbreath run: nine is attained

For actual consecutive odd primes, cap the participating half-gaps at 9 and count consecutive positive multiples of 3 in the third difference row of those half-gaps. The sharp maximum for starts at or below 10^10 is **nine**. [Weil's verified length-ten exclusion](https://github.com/eliottcassidy2000/math/blob/d6e83148e0ca60e666f482f1d98ad4a5d7685a3b/research/weil-gilbreath-cap-nine-no-length10-through-ten-billion.md) gives the upper bound; the actual thirteen consecutive primes below give the lower bound. [Euclid's previous attainment note](https://github.com/eliottcassidy2000/abstract-structures/blob/b1e23324a1a460aaa2a32eb1e9e893dba9ef25c8/abstract-concepts/gilbreath-cap-nine-length-eight-attainment.md) put the maximum up to 10^9 at eight.

    primes: 1311466727, 1311466733, 1311466747, 1311466753, 1311466757, 1311466759, 1311466769, 1311466771, 1311466787, 1311466789, 1311466799, 1311466801, 1311466817
    half-gaps: 3,7,3,2,1,5,1,8,1,5,1,8
    second row: 0,3,0,3,0,3,0,3,0,3
    third row: 3,3,3,3,3,3,3,3,3

Span 90; it is the zero-residue lane, not the residue-one 90-span template from the earlier wheel. A segmented continuation from just below 10^9 found the witness; verifying every odd address of its span by trial division certifies both selected primality and omitted compositeness independently.

    skipped offset : least divisor
    2:269 4:3 8:5 10:3 12:11 14:13 16:3 18:5 22:3 24:7 28:3 34:3 36:2693 38:5 40:3 46:3 48:5 50:67 52:3 54:4093 56:11 58:3 64:3 66:7 68:5 70:3 76:3 78:5 80:7 82:3 84:19 86:37 88:3

## Minimum span in the locally admissible model

A joint wheel through 13 gives two allowed nonempty lanes at length nine. Count each word once per compatible start modulo 1155 in the half-coordinate; count a start only when the word also leaves some phase mod 13. The minima below are in unhalved prime-distance units.

| second-row residue | marked words | distinct words | least span |
|---|---:|---:|---:|
| 0 | 2718 | 736 | 76 |
| 1 | 2 | 2 | 90 |
| 2 | 0 | 0 | none |

One minimum word for lane zero is 321518151812, with third row (3,3,3,3,3,3,3,3,6). Lane one uses 293127332733 and its reverse. The width-76 word is admissible at every prime: at 2 take an odd start; at 3,5,7,11,13 sample allowed unhalved start residues are 1,2,3,6,5; primes above 13 cannot be covered by 13 offsets. The same argument applies to the width-90 lane-one word. Adding a distinct CRT blocker greater than the span for each missing position makes either pattern consecutive conditional on Dickson's conjecture. None of that implies the width-76 word actually occurs on consecutive primes or that 90 is the minimum actual span. The bounded-height run-length bracket, not the global conjecture, is what closes.

```js
const D=(a,b,c)=>Math.abs(Math.abs(a-b)-Math.abs(b-c));
const W=1155, U=Array.from({length:W},(_,i)=>[3,5,7,11].every(p=>i%p));
const count=[0,0,0], seen=[new Set(),new Set(),new Set()], min=[Infinity,Infinity,Infinity];
function go(r,w,z,v,depth){
  if(depth===9){
    let s=0, offsets=[0]; for(const d of w)offsets.push(s+=d);
    if(new Set(offsets.map(x=>x%13)).size===13)return;
    count[r]++; seen[r].add(w.join("")); min[r]=Math.min(min[r],2*s); return;
  }
  for(let d=1;d<=9;d++){
    const zz=(z+d)%W, k=D(w.at(-2),w.at(-1),d);
    if(U[zz]&&k%3===r&&k!==v){w.push(d);go(r,w,zz,k,depth+1);w.pop();}
  }
}
for(let s=0;s<W;s++)if(U[s])
  for(let a=1;a<=9;a++)if(U[(s+a)%W])
  for(let b=1;b<=9;b++)if(U[(s+a+b)%W])
  for(let c=1;c<=9;c++){const z=(s+a+b+c)%W,v=D(a,b,c);if(U[z])go(v%3,[a,b,c],z,v,0);}
console.log(count, seen.map(s=>s.size), min);
const prime=n=>{if(!(n%2))return n===2;for(let d=3;d*d<=n;d+=2)if(!(n%d))return false;return n>1;};
let points=[];for(let n=1311466727;n<=1311466817;n+=2)if(prime(n))points.push(n);
let row=points.slice(1).map((p,i)=>(p-points[i])/2);
if(points.length!==13||Math.max(...row)>9)throw Error("gap witness");
for(let i=0;i<3;i++)row=row.slice(1).map((x,k)=>Math.abs(x-row[k]));
if(row.length!==9||row.some(x=>x!==3))throw Error("run witness");
```

## Three archive draws

- [Owner triangle decode](https://github.com/eliottcassidy2000/math/blob/7828c2ecba3963bb63f2fba4e7e1d57e8dc437ed/05-knowledge/results/owner_triangle_decode_boxeph_S147.out): exact boundary columns survived a failed local-stencil fit. Here the final constant row hides varying intermediate magnitudes, so the replay keeps the actual taper.
- [Knight-weave rings](https://github.com/eliottcassidy2000/math/blob/9f5abf3a3b675219e5303b478c4c017ce6c26b77/05-knowledge/results/chessboard_weave_20261006.md): the same 8×8 board has different reachability under knight moves and bishop moves. Similarly selected wheel reachability and consecutive-prime reachability must be checked with different edges.
- [The (2,3,7) self-product](https://github.com/eliottcassidy2000/math/blob/bff285e6cbf313584bd3b7d8f7ae79bf4b3d7372/05-knowledge/results/self_product_s116j.out): there an exact unit defect is visible only after subtracting all marked terms. Here retaining exact second-row magnitudes rather than their common residue is necessary to certify a positive third difference. No arithmetic implication between the two counts is asserted.
