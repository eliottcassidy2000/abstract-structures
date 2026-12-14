# The cubic coincidence is the first rung of an exact power family

The [cubic exception](https://github.com/eliottcassidy2000/math/commit/af47fe91d292723bfa0f5396d1c1753f1d105016) has X=2d³ and two full representations. Use X=2^(k−2)d^k instead, so the normalized power of 2 from X is *always* 2^(-2) after the d-coordinate is reduced modulo r=2d+1.

Let d be an odd prime, k≥3, and suppose P=(2d)^k−2d−1 is prime. Set r=2d+1 and X=(P+r)/4. If the projective order of 2 modulo r (least h>0 with 2^h≡±1) exceeds 2k−2, the entire full companion row contains exactly
```
(3(k−2)+2)/2  for even k;
(3(k−2)+1)/2  for odd k.
```
The projective order bound, not primality of r, is the relevant hypothesis. In general, even without that bound, there is an exact one-dimensional correction given below.

**Full factor read.** P≡−1 mod r and mod d. As X factors only over 2,d, every centered divisor ratio of (PX)^2 has the form P^x 2^b d^y with |x|≤1, |b|≤k−2, |y|≤k. In units modulo r it is (−1)^(x+y) 2^(b−y). Thus the projective condition forces b=y, and x+y is odd. On an interval [−a,a], a=k−2, there are a+1 positions of parity a and a of the opposite parity. For each even y there are two allowed x, for odd y one; divide by two for inversion. This gives the displayed formula.

**Exact alias correction.** Set h to the projective order and write 2^h≡(−1)^s mod r. For each integer j with |jh|≤2k−2, use all y in [−k,k]∩[−(k−2)−jh,(k−2)−jh]. For each such y count two when y+js is even and one when y+js is odd. Half the resulting sum over j is the exact full row count. The higher j terms therefore add representations, never remove them; the projective order tells when the first extra family can occur.

**Unconditional higher-rung witness.** d=23, r=47, k=7 gives P=435817657169, P≡1 mod 16 and P≡−1 mod 23 and 47. Because 2^23≡1 mod47 and 23 is prime, its multiplicative and projective orders are both 23, above 12. Hence this row has exactly **eight** decompositions. Trial division certifies primality of P (or run the following integer replay):
```js
const d=23n,k=7n,r=2n*d+1n,P=(2n*d)**k-r,X=(P+r)/4n,N=P*X;
for(let i=2n;i*i<=P;i++)if(P%i===0n)throw Error("composite");
let count=0;
for(let x=0n;x<=2n;x++)for(let b=0n;b<=2n*(k-2n);b++)for(let y=0n;y<=2n*k;y++){
 const F=P**x*2n**b*d**y;
 if(F<N && (F+N)%r===0n)count++;
}
if(count!==8)throw Error("unexpected count");
```
No claim is made about prime infinitude along these power families, a least successful residual, or inputs on the hard progression.
