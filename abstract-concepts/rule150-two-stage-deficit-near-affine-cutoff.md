# Rule 150's two-stage birth deficit near the affine cutoff

Consider the public Rule 150 singleton orbit and let C(k,T) count distinct length-k spatial words through (and including) row T. Set P to the largest dyadic number at most T, s=3P−k, j=T−P, and let

    A(k,T)=(T+1)k+(P²−3P+5)/3+j(j+1).
    F(s)=sum_{i≥0} max(0,s−2i).

In the band 0≤s≤P/2, the [first-half profile](https://github.com/eliottcassidy2000/abstract-structures/blob/6e4d19370cbfc674a0265a40ace1c48ba2789603/abstract-concepts/rule150-affine-deficit-first-half-dyadic-block.md) extends to every row of the block:

    A(k,T)−C(k,T) = sum_{i=0}^j max(0,s−2i)                 (0≤j<P/2)
    A(k,T)−C(k,T) = F(s)+sum_{i=0}^h max(0,s−2i)              (j=P/2+h).

At the midpoint the shortfall in the *new* words is therefore reset to s. At rows 3P/2+h, the birth count equals its affine prediction minus max(0,s−2h), including h=0. Example: P=16 and k=40, the next five cohorts from row 24 contain 48,52,56,60,64 words, versus affine predictions 56,58,60,62,64.

## Why the clock restarts

Use the [four-chart recurrence](https://github.com/eliottcassidy2000/abstract-structures/blob/4d6206da53f8698e029221cc37006dd6784d03d3/abstract-concepts/rule150-singleton-cumulative-word-birth-counts.md). The base P=2 uses T=3 and k=5,6, yielding deficits 2 and 0. For P≥4, k≥5P/2 ensures that at least one (in fact both) odd-chart inverses have length ≥P+2, while their horizon is O≤P−1. The longest period-three word at that horizon is P+1, by the cited sharp-cutoff proof. Thus no additional periodic double exposure is possible here. The affine terms obey the recurrence with the same constant correction, so the four deficits add.

Write Q=P/2. With k=3P−s, the two even offsets from 3Q are floor(s/2) and ceil(s/2); the odd offsets are one less. Nonnegative offsets are at most Q/2; negative offsets give zero. The identity

    (floor(s/2)−2u)_+ + (ceil(s/2)−2u)_+ = (s−4u)_+

pairs the even charts into exactly the even-index terms of F(s), and the odd charts into the odd-index terms (replace s by s−2). At T=3P/2+h, the even parent time is 3Q/2+floor(h/2), and the odd parent time is 3Q/2+floor((h−1)/2). For h≥1 both are in the second half and the same pairing reconstructs the partial sum, even indices and odd indices respectively. For h=0, the odd parent is in the last row of the first half; its first-half sum is already all of F at each eligible odd offset. Thus its *extra* partial sum is empty, as required. This proves the second-half formula by induction. At j=P/2−1 the first-half sum is already F(s), giving the claimed midpoint birth count.

The width band matters: at P=8, T=12, s=5 (k=19), the deficit is 15, not F(5)+5=14. No result about the actual Rule 30 center or about prime gaps follows from these affine chart identities.

## Independent exact replay

Directly enumerates the visible words, including padded boundary windows, at 1,428 second-half width/time pairs.

~~~js
let cases=0;
for(let P=2;P<=64;P*=2){
 const ws=Array.from({length:P/2+1},(_,i)=>3*P-i),masks=ws.map(k=>(1n<<BigInt(k))-1n), seen=ws.map(()=>new Set([0n]));let p=1n;
 for(let T=0;T<2*P;T++){
  for(let i=0;i<ws.length;i++){
   const k=ws[i],z=seen[i];
   for(let q=p<<BigInt(k-1);q>0n;q>>=1n)z.add(q&masks[i]);
   if(T>=3*P/2){const h=T-3*P/2,j=T-P,F=Math.floor((i+1)**2/4);
    let D=F;for(let r=0;r<=h;r++)D+=Math.max(0,i-2*r);
    let expected=(T+1)*k+(P*P-3*P+5)/3+j*(j+1)-D;
    if(z.size!==expected)throw Error([P,T,k,z.size,expected]);cases++;
   }
  }
  p=p^(p<<1n)^(p<<2n);
 }
}
if(cases!==1428)throw Error(cases);
console.log(cases);
~~~
