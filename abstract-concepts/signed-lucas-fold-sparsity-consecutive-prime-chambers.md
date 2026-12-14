# Signed Lucas sparsity on a genuine consecutive-prime tape

[Ramanujan's all-depth construction](https://github.com/eliottcassidy2000/math/blob/64d827cea680c365ce0ee128082c24e6f6928c95/research/ramanujan_gilbreath_exact_fold_sparsity_signed_lucas_all_depths.md) gives the exact minimum number of live label coefficients for a strict fold on increasing integer tapes. A strict cone requires *every* comparison in it to avoid a tie. This card separates actual-prime evidence, unconditional **full** support, and conditional **minimal** support.

## Finite audit on genuine primes

Sieve all 1,270,607 primes through 20,000,000. Each cell carries strictness precisely when both parent cones are strict and their values differ. On each strict cone, propagate the signed value differences and the gradient independently. Relevant counts:

| Depth | Strict cones | Least support on this tape | General integer minimum | Actual minimum-support count (general bound attained) |
|---:|---:|---:|---:|---:|
| 8 | 49,587 | 3 | 3 | 36 |
| 9 | 15,745 | 4 | 4 | 245 |
| 10 | 4,176 | 5 | 4 | 0 |
| 11 | 940 | 8 | 8 | 22 |
| 12 | 167 | 7 | 4 | 0 |
| 13 | 25 | 10 | 8 | 0 |
| 14 | 3 | 12 | 8 | 0 |
| 15 | 0 | none | 16 | 0 |

The first depth-eight attainment spans 1,124,303 to 1,124,437, with coefficient support at the endpoints and midpoint and apex 2. The depth-ten support-five minimum first starts at 15,382,181. The three depth-fourteen windows start at 4,808,933, 15,267,817, and 18,070,757, with respective supports 12,13,15. In this finite tape no deeper strict cone can exist, since it would contain a strict depth-fifteen subcone. Thus there is no strictly realized depth-27 or depth-127 stencil here, although tie-containing cones still exist and are not covered by this differentiability audit.

## Unconditional full support at any fixed depth

Use [Banks, Freiberg and Turnage-Butterbaugh, Theorem 1](https://arxiv.org/pdf/1311.7003) on a sufficiently large admissible tuple of offsets a_j=Q B^j, where Q is divisible by all primes up to the size of the tuple and B>2^d. It gives a fixed (d+1)-subset realized as successive primes infinitely often. In every depth-r signed forward difference within the selected offset list (1≤r≤d), the last offset has coefficient 1 and is at least B times the largest earlier offset. The sum of the absolute values of the other coefficients is 2^r−1<B. Thus every such forward difference is strictly positive, and induction makes the absolute-difference cone equal to the forward-difference cone. The apex uses every label with nonzero binomial coefficient. This establishes arbitrarily deep strict cones (indeed full support at each fixed depth), so the finite ceiling is not universal.

## Conditional minimum support, without skipped primes

Under [Dickson's conjecture for admissible linear forms](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B49458BB98CB2D9C93ACF3BB09B4B08D/S0010437X16007296a.pdf/dense_clusters_of_primes_in_subsets.pdf#page=2), every finite strictly increasing integer input occurs, after a positive dilation and translation, as infinitely many consecutive-prime blocks. For input x_0<...<x_d use offsets a_j=D(x_j−x_0) with D divisible by all primes ≤d+1. For every missing integer offset u between the endpoints choose a distinct prime q_u larger than the width and d+1; restrict the translation by T≡−u mod q_u. No desired offset dies modulo those q_u, and at the other primes the forms are admissible by the choice of D and the root-count bound. Dickson supplies infinitely many profiles where all desired positions are prime; for sufficiently large T each other position is composite by its assigned q_u. This is the CRT no-skip step, not an assumption that arbitrary primes found in an interval are consecutive. Dilation and translation preserve every strict comparison and the exact coefficient polynomial, so the increasing-integer minimum occurs on genuine consecutive primes at every fixed depth under that hypothesis. The unconditional theorem gives an unspecified subset and does not let us select the signed Lucas cancellations.

None of these conclusions settles the prime-2 anchored wall or the half-gap-bit nonperiodicity bound.

## Archive transfers

- [Lonely Runner endgame discharge](https://github.com/eliottcassidy2000/math/blob/0ea012bbba43671d01e7d479d2d65a874eb7d06a/05-knowledge/hypotheses/HYP-7161-endgame-parameter-discharge-deathstar-S33.md): isolate the remaining suppliers rather than promoting a bounded check. The remaining supplier here is the *prescribed* prime constellation; an unspecified subset supplies only full support.
- [Collatz barrier atlas](https://github.com/eliottcassidy2000/math/blob/944a17b49ab6ba6f3736b85fd5284663a2f375af/05-knowledge/results/collatz_procgen_20260922_barrier_atlas.md): state what the observer misses. This census sees strict comparison chambers and deliberately drops the tie strata, which may dominate at large depths.
- [Least odd totient lifts](https://github.com/eliottcassidy2000/math/blob/4a94d10a8822ff04f7ee36c60d88276c7ffa0874/05-knowledge/results/conjectures_io_totient_inverse_low_valuation_20261129/README.md): a replacement needs a simultaneous coprimality guard against the retained complement. Here each CRT guard makes an unwanted interior offset composite while leaving every desired endpoint admissible.

## Replay

Each update carries exact signed gradients; their absolute sums are bounded by 2^d, so the small integer arrays are sufficient at these depths.
```js
const N=20000000,A=new Uint8Array(N+1),p=[];
for(let i=2;i<=N;i++)if(!A[i]){p.push(i);if(i*i<=N)for(let j=i*i;j<=N;j+=i)A[j]=1;}
const w=x=>x?1+w(x&(x-1)):0;
const v=new Int32Array(15),C=new Int32Array(225);
function coeff(i,d){
 const n=d+1;C.fill(0);for(let j=0;j<n;j++){v[j]=p[i+j];C[j*n+j]=1;}
 for(let t=0;t<d;t++)for(let j=0;j<d-t;j++){
  const a=v[j+1]-v[j],sg=Math.sign(a);if(!sg)throw Error("tie");
  v[j]=Math.abs(a);for(let k=j;k<=j+t+1;k++)C[j*n+k]=sg*(C[(j+1)*n+k]-C[j*n+k]);
 }
 let s=0;for(let k=0;k<n;k++)s+=C[k]!==0;return s;
}
let a=Int32Array.from(p),b=new Int32Array(a.length),table=[];
for(let d=1;d<=15;d++){
 let live=0, hit=0, first=0, smallest=Infinity, at=0, samples=[];
 const extremal=d>1&&!(d&(d-1))?3:2**w(d);
 for(let j=0;j<p.length-d;j++){
  const val=(d===1||a[j]&&a[j+1])?Math.abs(a[j+1]-a[j]):0;b[j]=val;if(!val)continue;
  live++;if(d<3)continue;
  const s=coeff(j,d);
  if(s<smallest){smallest=s;at=p[j];}
  if(s===extremal){hit++;if(!first)first=p[j];}
  if(d===14)samples.push([p[j],p[j+d],s,val]);
 }
 table.push([d,live,hit,first,smallest,at,samples]);
 [a,b]=[b,a];
}
console.log({n:p.length,table});
```
