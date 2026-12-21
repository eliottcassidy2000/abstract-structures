# The one-short-gap primorial price is exact at every depth

**Theorem, in the all-wheel model.** For every integer t≥2, let H be the largest power of two at most t. Among all-wheel admissible hot t-depth words in Hardy's model (one short gap A, long gap B, A and B even, A≡B mod 4, 3|B and 3∤A), the least long gap is exactly the product of the primes at most H+1. This is not a statement about whether such a word occurs on consecutive primes.

Combine [Gauss's independently replayed 16 small blocks](https://github.com/eliottcassidy2000/math/blob/091961848aef3f8af2d85500fdd1b1946d529d2f/research/gauss-gilbreath-exact-primorial-price-through-131071.md) and [Cauchy's asymptotic inclusion–exclusion](https://github.com/eliottcassidy2000/math/blob/849ccf28a3fb3e4d66a8da44fcc72c1b81bb52ab/research/cauchy-gilbreath-primorial-exact-all-sufficiently-large-dyadic-blocks.md). The new part bridges *all* remaining sizes with explicit inequalities and five finite integer checks.

## Model and setup

[Hardy's lower bound](https://github.com/eliottcassidy2000/math/blob/36e5ab34fc9950eaa5045f6455e9b9029b6d30f0/research/hardy-gilbreath-dyadic-sharp-primorial-price.md) forces the primorial: the one short position must be visible in Pascal row t, so a long run contains at least H gaps. For the upper bound set B equal to that primorial and use H long gaps, then A, then H−1 long gaps. The position H is a binary submask of every t in its block, so the prefixes stay hot. Primes dividing B present no obstruction: they see at most two offsets (only one at 2). Primes greater than 2H+1 cannot fill their wheel.

Take H≥2^17, C=floor(39H/20), and Q=∏_{H+1<p≤C}p. Choose A≡−HB mod Q, A≡B mod 4 and A≡1 mod 3. This aligns the second run inside the first at every early band prime. There are X consecutive progression indices with 0<A<B, and X≥B/(12Q)−1. At each remaining prime C<p≤2H+1, the proportion of forbidden indices per period is d_p=(2H+2−p)/p, by Gauss's cyclic interval test.

## Uniform explicit bounds

For every dyadic H≥2^17, writing m for the number of remaining primes:
```
log(B/Q) > .046H,      m log H < .055H,      d_p < .026 .
```
For H≥2^22, [Dusart, Theorem 5.2](https://arxiv.org/pdf/1002.0442#page=4) supplies |ϑ(x)−x|≤.2x/(log x)²<.001x at the three arguments H+1,C,2H+1. In particular 2ϑ(H+1)−ϑ(C)>.046H and ϑ(2H+1)−ϑ(C)<.055H. Each remaining prime contributes more than log H. The five dyadic values through 2^21 satisfy the same two bounds by the exact sieve and rational log intervals below. The direct estimate d_p≤(.05H+2)/(1.95H)<.026 does not use a prime theorem.

Thus log X>.045H and μ=Σd_p<.0015H/log H. In the independent CRT product model the survival probability V=∏(1−d_p)≥exp(−2μ). Take K to be the least odd integer at least 10μ+10. The K-term Bonferroni lower bound is at least V−μ^(K+1)/(K+1)!≥V/2, using (K+1)!≥((K+1)/e)^(K+1). This is a bound on the formal independent model, not an assumption of independence on the short progression.

For each subset of k primes the exact joint forbidden count in X indices differs from X∏d_p by at most the number of CRT classes, at most (2H+2)^k. Therefore the accumulated rounding error up to order K is at most 2^m(2H+2)^K. Its log is below .022H: use m<.055H/log H, K<.015H/log H+12, log H>11, and 12 log(3H)<.002H. The main lower bound XV/2 has log greater than .044H. It follows that an admissible A actually exists for each of these H, not just in a formal CRT density. This closes the gap from the last directly verified block to the uniform theorem.

## Integer replay of the five transitional blocks

The logarithm intervals enclose 10^6 log(j/1024), 1024≤j≤2048, using the first 12 terms of the positive atanh series. The sum of the integer-rounding losses is below 12 and the remaining analytic tail is below one scaled unit (the atanh argument is at most 1/3). For each prime, bound its normalized mantissa between consecutive multiples of 1/1024 and add k log 2. All summed integers are below JavaScript's exact-integer limit. Positive margins are printed in scaled units.

```js

const scale=1000000n;
function interval(j){
 let a=BigInt(j-1024),b=BigInt(j+1024),s=0n;
 for(let k=1n;k<=23n;k+=2n)s+=2n*scale*a**k/(k*b**k);
 return [Number(s),Number(s)+13];
}
const L=Array.from({length:1025},(_,i)=>interval(i+1024)), log2=L[1024];
const M=4194305, C=new Uint8Array(M+1);
for(let p=2;p*p<=M;p++)if(!C[p])for(let j=p*p;j<=M;j+=p)C[j]=1;
const m=new Set();
for(let H=131072;H<=2097152;H*=2){m.add(H+1);m.add(Math.floor(39*H/20));m.add(2*H+1);}
let lo=0,hi=0,n=0,k=0,K=1;const T=new Map;
for(let x=2;x<=M;x++){
 if(x===2*K){K*=2;k++;}
 if(!C[x]){
  const j=Math.floor(1024*x/K)-1024;
  lo+=k*log2[0]+L[j][0];hi+=k*log2[1]+L[j+1][1];n++;
 }
 if(m.has(x))T.set(x,[lo,hi,n]);
}
const out=[];
for(let H=131072,k=17;H<=2097152;H*=2,k++){
 const a=T.get(H+1),b=T.get(Math.floor(39*H/20)),c=T.get(2*H+1),gap=2*a[0]-b[1],band=c[2]-b[2];
 if(gap<=46000*H||band*k*log2[1]>=55000*H)throw Error("prime sums insufficient");
 out.push([H,gap,band]);
}
console.log(out);
```

Three archive comparisons: [the signed Erdős–Straus factor bank](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/research/erdos-straus-short-window-signed-small-prime-bank.md) spends an inexpensive local budget before optimizing the remainder; [effective Fejér localization](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/01-canon/theorems/THM-2121-effective-fejer-localization-for-binary-shifted-combs.md) turns a positive main-term margin into a finite certificate; [the A000568 frontier](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/05-knowledge/results/hardy_a000568_verified_frontier_20261211.md) keeps a marked phase apart from its unmarked count. Here the actual CRT rounding estimate, not the free-phase density alone, makes the existence conclusion valid.
