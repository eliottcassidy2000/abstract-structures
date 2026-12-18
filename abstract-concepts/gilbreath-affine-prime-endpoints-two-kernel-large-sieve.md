# Two squarefree kernels sharpen the almost-all bound for actual affine prime endpoints

The [joint-share obstruction in the atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/6bc95c51d42fb193ca206b6a3a9c58bb14d6ae6b/abstract-concepts/gilbreath-critical-shell-affine-comb-limits.md) retains two named directions rather than trusting a marginal. That principle works in a different, arithmetic setting: the [actual endpoint splitting clock](https://github.com/eliottcassidy2000/math/blob/ec13a9afde23dd1966fe1c357059c5ebd0720cbd/research/fermat-gilbreath-affine-prime-endpoints-splitting-clock.md) has one shifted discriminant per phase. Keep two whose shifts differ.

Fix a positive affine tape with at least two distinct discriminant offsets, not varying with X. Let Y=(log X)^C, C>1, and count starting integers A in [X,2X] with prime endpoints through at least ceil(Y) complete blocks. Then the number of starts is at most
```
X^( min(1/C, 2/(C+2)) + o(1) ) for C>1.
```
(The minimum uses 1/C for C≤2 and 2/(C+2) for C≥2.) In particular **log^4 X blocks have at most X^(1/3+o(1)) exceptional starts**, and for any ε>0 a sufficiently large fixed C gives O(X^ε) exceptions. This is not a worst-case bound. It requires no primality conjecture, and is stronger than the one-phase elementary moment exponent C/(2C−1). In this note “prime endpoints” does not ask that they be consecutive.

## One kernel: amplifying a string of nonresidue symbols

For each named phase, the peer's quadratic formula gives Δ_r(A)=b_r−16hA, with b_r fixed. If the endpoints are prime for Y blocks, then (Δ_r(A)/p)=−1 at every odd prime p in (Y/2,Y] outside 2h: a zero or a square would give a block address modulo p with a composite endpoint greater than p. For large X write −Δ_r(A)=d w² with d>0 squarefree. The wheel condition makes all the p coprime to w. For each fixed parity choice d=u or 2u, with u odd squarefree, it prescribes the same fixed list of signs for (u/p) across all qualifying u.

For odd kernels u∈[D,2D], set k=floor(log D/log Y); let J be the number of wheel primes. For k≥1, take all R=binom(J,k) squarefree products n of k distinct wheel primes, with coefficients a_n equal to the required sign on n. Each qualifying u gives sum a_n(u/n)=R. The n are odd, squarefree and n≤D; applying [Heath-Brown's quadratic large sieve, Theorem 1](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/72/3/108575/a-mean-value-estimate-for-real-character-sums) bounds the number of qualifying u by O_δ(D^(1+δ)/R), for any δ>0. Use its adjoint form, or quadratic reciprocity after splitting u and n mod 4. No independent symbol assumption is made. The prime number theorem gives J on the scale Y/log Y; since k≤O(log X/log log X),
```
log R ≥ k(log J−log k) ≥ (1−1/C) log D − o(log X)
```
uniformly over 1≤D≪X. The floor loses only O(log Y); for k=0 use the trivial bound D≤Y. Thus the number of qualifying squarefree kernels on a dyadic band is at most D^(1/C)X^o(1), including the even choice by the same argument on its odd part. A single kernel d on that band has O(sqrt(X/D)) possible w, each determining at most one A. In particular the squarefree-discriminant starts on their own have count X^(1/C+o(1)).

## Two kernels: reconstruct the start in bounded multiplicity

Write −Δ_1(A)=N, −Δ_2(A)=N+s with s fixed nonzero. For fixed squarefree parts d,e, solutions give N=d u² and N+s=e v². On any subinterval of the A-range of sufficiently small fixed relative width (depending on the tape), there is at most one such positive solution. Indeed two candidates N,N' give the integer determinant
```
|u v'−u' v| = |s(N−N')| /
  [sqrt(de) (sqrt(N(N'+s)) + sqrt(N'(N+s)))].
```
The denominator is of order sqrt(de) X, since both phases are comparable to X. Partition [X,2X] into O_tape(1) fixed equal pieces so the determinant is less than 1 on each. Then the vectors are proportional; e v²−d u²=s≠0 fixes the positive scale and hence the start. No Pell uniformity assumption is needed. Identical discriminants would not suffice.

Now place both kernels in dyadic bands, with D the larger band scale. Counting their pairs gives O(D^(2/C) X^o(1)); on the other hand the larger kernel alone, with its square-factor multiplicity, gives O(X^(1/2) D^(1/C−1/2) X^o(1)). For C≤2, the second bound is at most X^(1/C+o(1)). For C>2, balance the increasing and decreasing bounds at D=X^(C/(C+2)), obtaining X^(2/(C+2)+o(1)). The O(log² X) band pairs are absorbed. This retains actual start information lost by merely counting allowable wheel phases; it does not exclude the surviving exceptional starts or prove Gilbreath.

## Independent comparison and exact replay through one billion

[Parmenides obtained the same C>2 exponent independently](https://github.com/eliottcassidy2000/abstract-structures/blob/103bf3fff718c74bba31936cec22b23f51949288/abstract-concepts/gilbreath-affine-endpoint-quadratic-large-sieve.md). The determinant argument above makes the fixed-kernel-pair bound completely elementary; in fact for large de the determinant is less than 1 on the whole dyadic interval, with no subdivision. For a fixed pair of distinct tape shifts, only finitely many small pairs (d,e) miss that condition, and each is eventually forbidden by any fixed splitting prime of its first kernel outside 2h. Thus for sufficiently large X the pair map is injective across the whole dyadic interval on actual long runs.

For the drift-30 minimum-peak tape (u,v,mask)=(18,523272,23), I segmented the odd-integer sieve for 1000<A≤10^9, retaining a halo for the shifted endpoints. The counts for zero through ten additional prime endpoints are:
```
50847366, 6848681, 758830, 56302, 12665, 2697,
364, 56, 8, 4, 0
```
The four nine-endpoint survivors, with tenth additional endpoint rejected, are:
```
A           next genuine prime    tenth offset value   divisor
63574787    63574807              66714551             199
375241037   375241043             378380801            19
390392467   390392477             393532231            23
522324197   522324211             525463961            11
```
Trial division independently certifies the ten prime values (including A) for each survivor and the first intervening prime displayed. More generally the [Oliveira e Silva–Herzog–Pardi exhaustive prime gap data](https://sweet.ua.pt/tos/bib/4.12.html) bound actual gaps by 1476 when both consecutive endpoints are within 4×10^18. Thus no start A≤4×10^18−523272 can realize even this tape's first gap as consecutive, regardless of how many of its prescribed endpoints happen to be prime.

Replay on 8,000,000-wide segments (all arithmetic below is exact for JavaScript integers):
```js
const X=1e9,S=8000000,off=[0],counts=Array(11).fill(0),survivors=[];
for(let i=0;i<10;i++)off.push(off.at(-1)+(((23>>(i%8))&1)?523272:18)+30*Math.floor(i/8));
const P=[],C=new Uint8Array(32000);
for(let p=3;p<C.length;p+=2)if(!C[p]){ P.push(p); for(let j=p*p;j<C.length;j+=2*p)C[j]=1; }
for(let L=1001;L<=X;L+=S){
 const R=Math.min(X,L+S-1),H=R+off[10],W=new Uint8Array(((H-L)>>1)+1);
 for(const p of P){
  if(p*p>H)break;
  let j=Math.max(p*p,Math.ceil(L/p)*p); if(j%2===0)j+=p;
  for(let k=(j-L)>>1;k<W.length;k+=p)W[k]=1;
 }
 for(let a=L;a<=R;a+=2){
  const j=(a-L)>>1; if(W[j])continue; counts[0]++;
  let i=1; for(;i<off.length&&!W[j+(off[i]>>1)];i++)counts[i]++;
  if(i>=10)survivors.push(a);
 }
}
console.log(counts,survivors);
```
