# Converse-fixed Hamilton tiles form literal square and rectangular bit banks

The [order-five 74→64 audit](https://github.com/eliottcassidy2000/numerology/blob/a05701380d41eed9d03829dd4c702e05a2cc8842/74/rule30-reflection-transport-and-order-five-tiling-overcount.md) separates merging isomorphism-class fibers from counting labeled chord tiles. There is a third object in between: a **fixed board** under converse followed by reversal of the marked Hamilton path. This admits both an explicit matrix dictionary and a classwise counting formula.

## The matrix dictionary

A board fixes the directed path 0→1→…→n−1 and chooses all bits on chords (i,j), j≥i+2. Under converse followed by path-label reversal a chord bit is sent to the bit at (n−1−j,n−1−i), without complement. So a fixed board has one free bit for each orbit of this reflection. Choose the representatives with i+j≤n−1.

- For n=2m+1, the successive i-rows of representatives have sizes 2m−1,2m−3,…,1. Lay them, from the longest down, on the last row and last column of the nested squares m×m, (m−1)×(m−1), … . This gives an explicit arbitrary m×m binary matrix.
- For n=2m, the sizes are 2m−2,2m−4,…,2. Use the last row and last column of the nested rectangles m×(m−1), (m−1)×(m−2), … . This gives an arbitrary m×(m−1) binary matrix.

Within each L, order cells along the row and then the column, counting their shared corner once; map chord bits in increasing j order. Reflection recovers the other triangle. Thus there are exactly 2^floor((n−1)²/4) fixed boards, and by the two-element orbit count there are

    (2^((n−1)(n−2)/2) + 2^floor((n−1)²/4))/2

converse orbits of boards. At n=5 that is 16 fixed out of 64 boards, and 40 board orbits, not ten converse-merged isomorphism classes. These are different quotient levels.

## Classwise fixed mass and a symmetric path witness

For a tournament T, the usual tile mass is H(T)/|Aut(T)|: each directed Hamilton path orders the labels once, and automorphisms act freely on these label orders. A board in the fiber is fixed exactly when reversal of its Hamilton path is implemented by an involutive anti-automorphism σ of T. Such an involution is unique for that path. It has no fixed vertex for even n and exactly one for odd n, since two fixed vertices would retain and reverse the same arc.

Every self-converse tournament has such a fixed board. Its automorphism group has odd order, since a permutation involution would swap some pair and could not preserve the arc. Adjoining an anti-automorphism doubles the group, so an involution exists and must be anti. When n is even choose from each pair the vertex beating its partner, order this transversal by any Hamilton path, and append the reversed σ-image. When n is odd choose from each pair the vertex beating the unique fixed vertex, put the fixed vertex in the middle, and use the same mirror construction. This proves existence constructively; the other fixed boards need not use that particular transversal.

For exact counts, let N_σ count Hamilton paths among all transversals, ending at a vertex beating its partner (even case) or the fixed vertex (odd case). Each is the first half of a reversible path. Then

    fixed(T) = Σ_σ N_σ / |Aut(T)| = N_σ / |C_Aut(T)(σ)|.

All anti-involutions are conjugate by the Sylow theorem, and conjugation can be taken in Aut(T) by composing an anti conjugator with σ. A subset-and-last-vertex path recurrence counts N_σ, with one chosen vertex per covered pair and the stated final restriction. Unlike full H(T), this uses named paired vertices.

At order five the self-converse fibers give pairs (tile mass, fixed mass):

    (1,1), (1,1), (3,3), (5,1), (9,1), (9,3), (11,3), (13,3).

In particular two self-converse tournaments have the same tile mass 9 but different fixed masses. At order six, there are likewise two mass-15 fibers with fixed masses 9 and 3. So neither declaring a class self-converse nor knowing its ordinary Hamilton tile count recovers this marked statistic. This adds an exact staircase-to-matrix seam and a new symmetric Hamiltonian read, not a proof of Chan–Pak.

## Replay

```js
function perm(A){return A.length?A.flatMap(x=>perm(A.filter(y=>x!==y)).map(p=>[x,...p])):[[]];}
function census(n){
 const p=perm([...Array(n).keys()]),ch=[];
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)ch.push([i,j]);
 const a=new Uint8Array(n*n),data=new Map();
 const set=(i,j,b)=>{a[i*n+j]=b;a[j*n+i]=b^1;};
 for(let i=0;i<n-1;i++)set(i,i+1,1);
 const key=(rev)=>{let low=Infinity;for(const q of p){let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++) k=2*k+(a[n*q[i]+q[j]]^rev);if(k<low)low=k;}return low;};
 for(let z=0;z<2**ch.length;z++){
   for(let i=0;i<ch.length;i++){const [j,k]=ch[i];set(j,k,(z>>i)&1);}
   const k=key(0);if(!data.has(k))data.set(k,{rev:key(1),h:0,f:0});
   const d=data.get(k);d.h++;
   if(ch.every(([i,j])=>a[i*n+j]===a[(n-1-j)*n+n-1-i]))d.f++;
 }
 return [...data].filter(([k,v])=>v.rev===k).map(([k,v])=>[k,v.h,v.f]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
}
console.log([4,5,6].map(n=>[n,census(n)]));
```
