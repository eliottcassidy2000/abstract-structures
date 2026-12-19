# The Rule 150 affine deficit throughout the first half of each dyadic block

For the public single-seed Rule 150 orbit, let C(k,T) count the length-k words seen through row T. The [cumulative four-chart census and sharp cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/4d6206da53f8698e029221cc37006dd6784d03d3/abstract-concepts/rule150-singleton-cumulative-word-birth-counts.md) give the affine count A(k,T)=(T+1)k+(P²−3P+5)/3+j(j+1) for T=P+j, P dyadic, k≥3P. The [first two rows of the deficit profile](https://github.com/eliottcassidy2000/abstract-structures/blob/1eec23faabe499c8e48f8fb27c986ea1241348d7/abstract-concepts/rule150-singleton-cumulative-word-birth-counts.md#exact-deficits-one-and-two-rows-into-a-dyadic-scale) are the j=0 and j=1 cases below.

**Theorem.** For 0≤j<P/2 and 0≤s≤P,

    A(3P−s,P+j) − C(3P−s,P+j) = sum_{i=0}^j (s−2i)_+ .

Here (x)_+ means max(0,x). With m=min(j,floor(s/2)), this equals (m+1)(s−m). At fixed width k=3P−s, the number of *new* words at row P+j, for 1≤j<P/2, is exactly k+2j−(s−2j)_+. Its increment per row is four below the moving kink until it reaches the affine birth count, and two after. For example, at k=32, T=20 (P=16, s=16, j=4), the deficit is 60 and row 20 introduces 32 new words, not the affine prediction of 40.

## Proof

Use the published chart census: two even inverses of lengths floor(k/2), ceil(k/2), at horizon E=floor(T/2), and the same two lengths plus one for the odd inverses at horizon O=floor((T−1)/2). The fixed duplicate correction is five; a further correction requires both odd charts to have exposed one of the period-three words. The same affine expressions satisfy the four-term recurrence minus five (the floor and ceiling lengths sum to k, and the sum of the odd-chart lengths is k+2).

There is no extra periodic collision here. Put P=2Q. At k≥2P either odd parent has length at least P+1. For dyadic P≥2, the earliest possible appearance of any 110-periodic word of length P+1 in the impulse orbit is at least P−1. For P=2 the earliest possibility is row 1. For larger P the segment includes adjacent ones and cannot occur in an even row, since such rows have zeros at all odd sites. At odd time it inverts in its chart to a period-three segment of length at least P/2+1. Induction gives time at least 2(P/2−1)+1=P−1. In the first half of the block O≤3P/4−1<P−1. This kills the extra correction even at k=2P. The direct base P=2 uses k=4,5,6 and T=2, for which counts are 11,15,19.

Write the two even offsets from 3Q as floor(s/2), ceil(s/2), and the odd offsets as those two values minus one. The even parent has j'=floor(j/2) and the odd parent has j''=floor((j−1)/2), both in the first half of their block whenever j≥1. For negative offsets the deficit is zero by the published affine cutoff. If j=0 the odd horizon is Q−1, so the odd lengths, at least 2Q+1, already lie beyond the affine cutoff for that older block. Treat the missing odd sum as empty. All nonnegative offsets are at most Q. By induction the two even contributions combine to the terms with indices i=2u, via

    (floor(s/2)−2u)_+ + (ceil(s/2)−2u)_+ = (s−4u)_+ .

The two odd contributions combine to the terms i=2u+1, by substituting s−2 in that identity. This proves the stated sum, including the moving kink. No claim is made in the second half of the dyadic block, where odd chart terms can have nonzero periodic corrections and even the rightmost deficit can double, or about Rule 30 or Gilbreath.

## Replay

The following directly enumerates words (not the recurrence) for 2,795 width/time pairs through P=64. BigInt arithmetic is exact. The row polynomial is translated so that its left edge is degree zero.

~~~js
function direct(P) {
let ws=Array.from({length:P+1},(_,i)=>2*P+i), sets=ws.map(()=>new Set([0n])), masks=ws.map(k=>(1n<<BigInt(k))-1n), A=1n;let checks=0;
for(let t=0;t<P+Math.max(1,P/2);t++){
for(let i=0;i<ws.length;i++){let k=ws[i],B=A<<BigInt(k-1),m=masks[i],S=sets[i];for(;B;B>>=1n)S.add(B&m);
if(t>=P){let j=t-P,s=3*P-k,b=(P*P-3*P+5)/3+j*(j+1);
let d=0;for(let u=0;u<=j;u++)d+=Math.max(0,s-2*u);
if(S.size!==(t+1)*k+b-d)throw Error([P,t,k,S.size,(t+1)*k+b-d]);checks++;}}
A=A^(A<<1n)^(A<<2n);
}
return checks;
}
let n=0;for(let P=1;P<=64;P*=2)n+=direct(P);if(n!==2795)throw Error(n); console.log(n);
~~~
