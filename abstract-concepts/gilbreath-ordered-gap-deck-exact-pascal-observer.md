# Exact criterion for reading a Gilbreath parity apex from local gap decks

For a finite integer gap tape of width n, let the observer keep (i) the ordered first and last k−1 entries, and (ii) the full multiset of consecutive **ordered** length-k subwords. Let J=[k−1,n−k] be the unpinned interior, in zero-based coordinates, and put d=n−1.

**The parity of the absolute-difference apex is determined by this observer on all tapes iff the mask** `1_{j & d = j}` **is constant on J** (including when J is empty). For every fixed k the observer fails at arbitrarily large depths. This strengthens the [peer's single-gap-multiset obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/497ab6a9dc6d2239f18893b5b663bb0d25c8e60c/abstract-concepts/pollock-octahedral-selector-width-gilbreath-ordered-mask.md) to ordered subwords of any fixed width.

## Proof

Absolute difference is addition modulo 2, so the apex is the dot product with the Pascal row of depth d, whose odd coefficients are at the submasks of d. The full multiset of entries is recovered by reading the last symbol of every k-subword with multiplicities and adding the first k−1 entries. So if the stencil is constant on the interior, its missing contribution is either zero or the full interior parity, and everything else is individually pinned.

If the stencil differs at j and j' in J, make one tape identically 2 except for a single 1 at j, and the other identically 2 except at j'. Both retain the same boundaries and exactly the k words containing the 1 (one at each subword coordinate), with all other words constant. Their stencil dots differ. To realize failures at arbitrarily large depth use d=3·2^s with 2^s≥k and 2^s+1≤d−k+1. Positions 2^s and 2^s+1 are respectively in and out of the stencil. Conversely at dyadic d the only stencil sites are endpoints, so the criterion gives a positive exact sufficiency result there.

The example alone is not a consecutive-prime claim. It can be made prime-admissible without changing the parity by multiplying all half-gaps by the product of odd primes up to n+1 (so at every small odd prime all positions coincide mod p; larger primes see fewer slots than residues, and all full gaps are even). For each tape separately one can additionally force every unwanted intervening site composite with CRT using distinct primes exceeding the span. Turning such a CRT lane into arbitrarily large **actual consecutive prime** tapes would require a prime-tuples result, not this combinatorial proof.

## Actual prime checks

These are ordinary consecutive-prime windows, with half-gaps as the tape entries:
- k=2, width 6: 191 through 227, versus 197 through 233. Tapes (1,2,1,6,6,2) and (1,6,6,2,1,2); actual apices 3 and 2.
- k=3, width 7: 71843 through 71899, versus 327473 through 327529. Tapes (3,6,3,6,1,3,6) and (3,6,1,3,6,3,6); apices 1 and 0.
- k=4, width 24: 7 through 107, versus 13 through 113; apices 1 and 0. The abstract width threshold for k=4 is 12 by direct application of the criterion; width 24 is the first found among endpoints ≤1,000,000, not an unconditional minimum for actual primes.

None is anchored at prime 2. The needed new input is a restriction specific to the true prime tape, not a more complete deck over a bounded subword width.

Exact prime-window replay (the key appends both ordered endpoint contexts):
```js
function gram(limit,kmax,dmax){
 const s=new Uint8Array(limit+1); for(let i=2;i*i<=limit;i++)if(!s[i])for(let j=i*i;j<=limit;j+=i)s[j]=1;
 const ps=[];for(let j=3;j<=limit;j+=2)if(!s[j])ps.push(j);const a=ps.slice(1).map((p,i)=>(p-ps[i])/2);
 let hits=[];
 for(let k=2;k<=kmax;k++){
  for(let d=k;d<=dmax;d++){
   let n=d+1;const mask=Array.from({length:n},(_,i)=>i).filter(i=>(i&d)===i);if(mask.every(i=>i<k-1||i>=n-k+1))continue;
   const m=new Map();let hit;
   for(let i=0;i+n<=a.length;i++){
    const st=[];for(let j=0;j+k<=n;j++){let z=0;for(let l=0;l<k;l++)z=z*128+a[i+j+l];st.push(z)}st.sort((a,b)=>a-b);
    const key=a.slice(i,i+k-1).join(",")+"|"+st+"|"+a.slice(i+n-k+1,i+n).join(",");
    let p=0;for(const j of mask)p^=a[i+j]&1;const old=m.get(key);if(old&&old.p!==p){hit=[k,d,ps[old.i],ps[i],a.slice(old.i,old.i+n),a.slice(i,i+n)];break}if(!old)m.set(key,{p,i});
   }
   if(hit){hits.push(hit);break}
  }
 }
 return hits
}
console.log(gram(1000000,4,23));
```
