# First 25: which rational-circle reductions still carry a tournament direction?

The shared image has a rational perimeter. This atlas reduces rational directions modulo n for every n=1,…,25. It is a companion to [the image's projective collision test](https://github.com/eliottcassidy2000/numerology/blob/4d247a7816695d50ac6d1bd00fb0ffc157c527c8/atlas/first-25-projective-reduction-and-erasure-test.md) and [the archived Farey–Chan–Pak determinant construction](https://github.com/eliottcassidy2000/math/blob/83973c6a756b8381d3c0f84c9b6627941a41f582/05-knowledge/results/chanpak_tournament_sl2_20261124/FAREY-SEVEN.md). The additional mark here is a square-character sign, not a guess about what every badge in the image labels.

## The exact orientation criterion

Reduce primitive pairs (a,b) mod n and identify unit multiples. There are ψ(n)=n∏_(p|n)(1+1/p) projective directions. Connect two when the determinant of representatives is a unit. Every direction has exactly n such neighbors: a basis change takes it to (1,0), and the other direction then normalizes uniquely to (x,1). The count ψ follows at p^a by counting all vectors except those divisible by p, dividing by the number of units, and taking CRT products. Unit determinant is a reduction of the Farey unimodularity test; it is not the assertion that the originally pictured integer pair has determinant ±1.

A **quadratic unit character** can orient this graph by the sign of the determinant precisely if χ(−1)=−1; otherwise swapping endpoints gives the same sign. Such a character exists iff −1 is not a square in the unit group, because the group modulo its squares is a binary vector space. By CRT this means 4|n or some p≡3 mod 4 divides n. Fixing one representative at each vertex is essential: multiplying a representative by a negative-character unit reverses exactly its incident arcs. It does not give an intrinsic orientation on projective points. In fact the determinant-one quarter turn exchanges the two axis directions, so an invariant orientation there without a lift is impossible.

At modulus 24 there are **48 directions** and 24 neighbors each, and a quadratic orientation exists; at 25 there are **30 directions** and 25 neighbors each, but no quadratic orientation. The change comes from the 4-part of 24 versus −1 being a square at 25. More modular slots or more edges do not replace the missing sign.

## A tournament check that the lift cannot hide

At the primes 3,7,11,19,23 the graph is complete and the quadratic character is odd. The sign matrix C of any choice of marked representatives satisfies CCᵀ=pI. In the standard frame use columns (x,1) plus (1,0). The finite-index rows have off-diagonal correlations −1 on the finite positions, canceled by the common infinity entry; this is the quadratic-character identity obtained by counting z²=x(x+1), or factoring the associated difference of squares. The infinity row is orthogonal by the character's zero sum. Changing representatives gives C↦SCS with S diagonal ±1 and preserves the identity.

Consequently every such tournament has outdegree variance p/4 and exactly (p+1)p(p−1)/24 directed triangles: its row sums have squared norm p(p+1), and the transitive triples number Σ_v binom(outdegree(v),2). This makes concrete contact with the four-vertex eight choices. At p=3 there are eight sign choices after fixing one vertex, and all have one directed triangle. Exactly four are a cyclic triple plus a source and four are a cyclic triple plus a sink (direct switching on the three remaining signs). These are not the archive's 1,1,1,5 metagraph fibers; the comparison tells us exactly which interpretations of “eight tiles” are different.

## All 25 rows

The last column cross-indexes the number of ones in depth n of the single-seed Rule 90 cone, 2^popcount(n), from the mod-2 Pascal mask. It is a separate read, not an invariant of the Farey graph. The four-vertex coincidence is explicit: n=3 gives four projective directions and four live Pascal taps, but the directional lift needs the quadratic character, not the Pascal row.

| n | directions | unit neighbors | other directions | quadratic orientation? | Rule 90 taps |
|---:|---:|---:|---:|:---:|---:|
| 1 | 1 | 0 | 0 | — | 2 |
| 2 | 3 | 2 | 0 | no | 2 |
| 3 | 4 | 3 | 0 | yes | 4 |
| 4 | 6 | 4 | 1 | yes | 2 |
| 5 | 6 | 5 | 0 | no | 4 |
| 6 | 12 | 6 | 5 | yes | 4 |
| 7 | 8 | 7 | 0 | yes | 8 |
| 8 | 12 | 8 | 3 | yes | 2 |
| 9 | 12 | 9 | 2 | yes | 4 |
| 10 | 18 | 10 | 7 | no | 4 |
| 11 | 12 | 11 | 0 | yes | 8 |
| 12 | 24 | 12 | 11 | yes | 4 |
| 13 | 14 | 13 | 0 | no | 8 |
| 14 | 24 | 14 | 9 | yes | 8 |
| 15 | 24 | 15 | 8 | yes | 16 |
| 16 | 24 | 16 | 7 | yes | 2 |
| 17 | 18 | 17 | 0 | no | 4 |
| 18 | 36 | 18 | 17 | yes | 4 |
| 19 | 20 | 19 | 0 | yes | 8 |
| 20 | 36 | 20 | 15 | yes | 4 |
| 21 | 32 | 21 | 10 | yes | 8 |
| 22 | 36 | 22 | 13 | yes | 8 |
| 23 | 24 | 23 | 0 | yes | 16 |
| 24 | 48 | 24 | 23 | yes | 4 |
| 25 | 30 | 25 | 4 | no | 8 |

```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
const mod=(a,n)=>(a%n+n)%n;
const sqr=(x,n)=>Array.from({length:n},(_,i)=>i).some(a=>gcd(a,n)===1&&mod(a*a,n)===x);
let table=[];
for(let n=1;n<=25;n++){
 if(n===1){table.push([1,1,0,0,"—",2]);continue;}
 const units=Array.from({length:n},(_,i)=>i).filter(a=>gcd(a,n)===1),V=[],S=new Set();
 for(let a=0;a<n;a++)for(let b=0;b<n;b++){
  if(gcd(gcd(a,b),n)!==1||S.has(a*n+b))continue;
  V.push([a,b]);for(const t of units)S.add((a*t%n)*n+b*t%n);
 }
 const deg=V.map(([a,b])=>V.filter(([c,d])=>gcd(mod(a*d-b*c,n),n)===1).length);
 if(!deg.every(d=>d===n))throw Error(n);
 const pop=n.toString(2).replaceAll('0','').length;
 table.push([n,V.length,n,V.length-1-n,sqr(n-1,n)?"no":"yes",2**pop]);
}
console.log(table);
```
