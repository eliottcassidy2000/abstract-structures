# Exact large fibers of the two-boundary Gilbreath observer

The [two-boundary quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/2c8a0412a97fdb1304e4cac96c0762c1a8fd5d14/abstract-concepts/gilbreath-arbitrary-strip-exact-two-boundary-observability.md) identifies states with the same last-carry output under **every** future drive. Here are sharp counts of how much it can forget in small integer alphabets, and an exact larger fiber. The drive itself is not capped, unlike the [cap-two driven observer](https://github.com/eliottcassidy2000/math/blob/5b199d5c2b19f950189057030b7382ca70cf121e/research/weil-gilbreath-cap-two-exact-observer-and-first-breach.md).

## Sharp maximum at old height cap two or three

In any width k≥2 fiber, the left boundary modulo two determines the entire initial parity word: it applies the unit-triangular mod-two Pascal matrix. The two extreme heights are also specified. Each interior parity has at most two representatives in {0,1,2} or {0,1,2,3}, so at most 2^(k−2) states share any boundary record.

This maximum is attained. Set both extremes to 1 and choose each interior height independently from {0,2}. Each absolute-difference row of length at least two again has extremes 1 and even interior heights, because even/even differences stay in {0,2} and both 0 and 2 are at distance 1 from 1. The final apex is zero. All these states are indistinguishable for arbitrary future inputs, not just a specially chosen probe bank.

## Cap four: one exact fiber with asymptotically a quarter of all ternary interiors

Let n=k−2 and consider only the family

    (1, 2a₁, …, 2a_n, 1),        a_j in {0,1,2}.

Fix each boundary below the apex to be 1, and the apex to be zero. Then the number of surviving states is **(3^n+2n+3)/4**. At n=4 there are 23, versus 16 at cap three. This is the exact size within the stated family, not a claim of global maximality at cap four or a census of prime tapes.

To see it, meanwhile the two extreme heights of the outer triangle remain 1 precisely when every respective boundary height of the interior triangle on a remains 0 or 1. Its interior rows are just doubled copies of D^t(a) for the ordinary absolute-difference operator D. For a word in {0,1,2}, the left boundary stays binary at every depth **iff its first nonzero symbol is 1, or it is all zero**. A leading run of zeros moves the first nonzero left without changing its value. If the first nonzero is 2 it therefore eventually hits the left boundary. If a word begins at 1, its initial run of ones either covers the word (giving zero) or ends at a height 0 or 2 (giving first nonzero difference 1). Thus the good property is preserved by D. Reflect for the right criterion.

The count follows: one all-zero word, n words with a single 1, and for distinct first and last nonzero addresses i<j, both fixed to 1 and 3^(j−i−1) arbitrary interiors. Summing gives the closed formula. This construction can be translated to positive raw half-gaps by adding a common positive constant to every height; only the initial two boundary entries change. It does not ensure consecutive primes realize those gaps.

## Other records in the same family reduce to binary linear equations

Fix the parity word p of the inner tape, and let q indicate height 2 in a; q is zero at parity-one sites. Under one ordinary difference row,

    p'_j = p_j XOR p_(j+1),
    q'_j = (1−p_j)(1−p_(j+1))(q_j XOR q_(j+1)).

If either parent is odd, height 2 cannot result; if both are even, the second line is just the difference of two even magnitudes in {0,2}. Thus q propagation is linear over F₂ after the inner parity tape is fixed. For any specified outer boundary record, each observed outer transition between heights 1 and 3, together with the inner parity at that endpoint, either determines q there or certifies inconsistency. The reason is that |b−2a| is injective on each parity class of a in {0,1,2} when b is 1 or 3. Hence the possible inner q at a fixed p form an affine binary space, whose exact size is a power of two. The unrestricted fiber in this family is a sum of those powers of two over the inner parity tapes. This supplies a count, not a relaxation from freely assigning signs at each depth.

For the constant-one record the linear enumeration at inner lengths 1,…,12 yields 2,4,9,23,64,186,551,1645,4926,14768,44293,132867, matching the formula. This explains a genuine loss of state under every output probe, rather than a poor choice of drive. The [full append-51 reset on actual primes](https://github.com/eliottcassidy2000/math/blob/14e9715b081344342f072af8fe663a4ba11ce1ab/research/gilbreath-last-receipt-full-lift-box-exact-reset-51.md) is a different finite result, not derived from this alphabet model.

```js
function layer(n,s){
 let p=Array.from({length:n},(_,i)=>(s>>>i)&1),q=p.map((v,i)=>v?0:1<<i),vars=n-p.reduce((a,b)=>a+b,0);
 let R=[];while(p.length){
 R.push(q[0],q.at(-1));
 q=q.slice(1).map((x,i)=>p[i]||p[i+1]?0:x^q[i]);p=p.slice(1).map((x,i)=>x^p[i]);}
 const basis=[];for(let x of R)while(x){let b=31-Math.clz32(x);if(!basis[b]){basis[b]=x;break;}x^=basis[b];}
 return vars-basis.filter(Boolean).length;
}
const out=[];for(let n=1;n<=12;n++){
 let c=0,max=0;for(let s=0;s<1<<n;s++){const d=layer(n,s);c+=2**d;max=Math.max(d,max);}
 out.push([n,c,max,Array.from({length:n},(_,i)=>layer(n,1<<i))]);
}
for (const [n,c] of out) if (4*c!==3**n+2*n+3) throw Error([n,c]);
```
