# Sharp finite convergence exponent for negative Pascal packets

The [two-block classification](https://github.com/eliottcassidy2000/abstract-structures/blob/f47d6d75a97475a22f1dc1d52e31b53e716ee772/abstract-concepts/gilbreath-pascal-cooling-arbitrary-dyadic-subsequences.md) and the [independent parallel classification](https://github.com/eliottcassidy2000/math/blob/e2352e09efb92b1661945f5d2d75173bd2156376/research/gauss-gilbreath-complete-biased-cooling-packet-limits.md) give the limiting model. The extra question here is **how fast the finite packet approaches its effective fair-register model**, and which small probe attains the rate.

Fix a power B>max(d,J), d≥1, with t=B(v+1)−d, v≥0. Let σ=1−2p for iid Bernoulli-p endpoint labels and M=2^popcount(v). The comparison packet has min(d,J) fair initial bits and, when J>d, iid order-d differences with bias parameter (1−σ^(2^popcount(v+1)))/2, independent of those initial bits. This comparison uses the finite current high statistic, not a limit taken first. Put s=floor(log₂ d), q=d−2^s, and E=MB/2^s. Then every nonzero Walsh discrepancy has modulus at most |σ|^E. If J>q the bound is attained by the polynomial (1+X)^q. The rate exponent is independent of the choice of admissible B.

For 0<p<1, J>q, and biased endpoints, the total variation distance obeys

    (1/2)|σ|^E ≤ TV ≤ (2^J−1)|σ|^E/2.

Moreover the actual finite probability of an all-zero J-packet exceeds the fair-register model's probability by at least 2^(−J)|σ|^E and at most (1−2^(−J))|σ|^E. Thus even the no-ceiling observable detects the same exponent at fixed packet length, with a known sign. This is an iid model and does not estimate actual prime gaps.

## Proof

For a test A, let (1+X)^(B−d)A=L+X^B R as in the two-block calculation. The Walsh characters with L=R agree exactly between the two laws. Otherwise L+R is nonzero and divisible by (1+X)^(B−d), because reducing modulo 1+X^B=(1+X)^B gives L+R. Within polynomials of degree less than B, the minimum nonzero coefficient weight under this divisibility is B/2^s:

- Whenever (1+X)^(B/2) divides a polynomial, its two halves agree. Dividing by 1+X^(B/2) halves its coefficient weight and reduces both the block length and required divisibility exponent by B/2.
- Repeat while the length is at least 2d. If d is a power of two, the remaining length is d and the minimum weight is one. Otherwise the remaining length is the smallest power of two greater than d, and divisibility by 1+X forces a minimum weight of at least two.
- The polynomial (1+X)^(B−2^s) realizes the resulting bound, by the binary expansion of B−2^s.

The finite two-count identity then gives W≥M wt(L+R)≥E, because wt(L)+wt(R)≥wt(L+R). For A=(1+X)^q, the low polynomial is (1+X)^(B−2^s), so R=0 and both inequalities are equalities. The degree condition on A is precisely J>q. Consecutive admissible powers of two B describe the same E: doubling B halves M, from dropping a terminal 1 in the high quotient v. Equivalently E=2^(ν₂(t+d)+popcount(t+d)−1−s).

Walsh inversion gives the TV upper bound by summing absolute character discrepancies, and testing the attaining character gives the lower bound. At the all-zero packet every Walsh character equals one. Since t≥1, each W is even (evaluate at X=1), so all off-subspace discrepancies are nonnegative. That proves the signed bounds without cancellation.

## Replay

The initial replay checks the block formula; the second scan checks the sharp exponent against every test in 400 small parameter sets.

```js
const wt = n => { let j=0;for(;n;n&=n-1n)j++;return j; };
function direct(t,A){let j=1;for(;t;t=Math.floor(t/2),j*=2)if(t%2)A^=A<<BigInt(j);return wt(A);}
function formula(t,A,B){
 const u=t%B,v=Math.floor(t/B),g=BigInt(B);
 let low=A;for(let z=u,j=1;z;z=Math.floor(z/2),j*=2)if(z%2)low^=low<<BigInt(j);
 const L=low&((1n<<g)-1n),R=low>>g;
 const m=2**wt(BigInt(v)),r=2**(wt(BigInt(v+1))-1);
 return r*(wt(L)+wt(R))+(m-r)*wt(L^R);
}

let checks=0;
for(const B of [8,16,32])
 for(let d=1;d<Math.min(B,10);d++)
  for(let v=0;v<=15;v++){
   const J=Math.min(d,7),t=B*(v+1)-d;
   const e=B*2**wt(BigInt(v))/2**Math.floor(Math.log2(d));
   const q=d-2**Math.floor(Math.log2(d));
   let minimum=Infinity;
   for(let a=1;a<2**J;a++){
    const A=BigInt(a);
    // Reduce (1+X)^(B-d) A modulo 1+X^B in two blocks.
    let K=A;
    for(let z=B-d,i=1;z;z=Math.floor(z/2),i*=2)if(z%2)K^=K<<BigInt(i);
    const mask=(1n<<BigInt(B))-1n;
    if(((K&mask)^(K>>BigInt(B)))!==0n)minimum=Math.min(minimum,direct(t,A));
   }
   if(minimum<e||(J>q&&minimum!==e))throw Error(JSON.stringify({B,d,v,e,minimum}));
   checks++;
  }
if(checks!==400)throw Error(checks);
console.log({checks});
```
