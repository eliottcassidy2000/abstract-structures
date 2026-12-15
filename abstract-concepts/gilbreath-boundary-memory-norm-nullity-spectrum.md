# Gilbreath feedback: the complete nullity distribution for unit memory

[Heraclitus's invariant-coordinate matrix](https://github.com/eliottcassidy2000/math/blob/7ea8d49ba3e717c6a1b0a34e6bc887bec4dd32db/research/heraclitus_gilbreath_boundary_feedback_norm_and_rank_20261215.md) gives the rank for a supplied causal linear feedback h, with terminal trace R=hC. Here we classify **all** unit h of each duration, including the largest possible ambiguity, and independently test four specified feedback laws on integer prime rows. The [preceding atlas card on equality](https://github.com/eliottcassidy2000/abstract-structures/blob/707b103aef5e5f5d178fbaee03272ab83d8d1b7a/abstract-concepts/gilbreath-equal-boundaries-reflection-charge-enumerator.md) does not tell us how commonly other feedback laws are degenerate.

## Norm image and multiplicities

Write z=1+t, u=t²/z and h=A(u)+tB(u); these coordinates are triangular by t-valuation. For a unit h, A_0=1. The determinant is 1+N(h) with N(h)=A²+uAB+uB². The constant norm term is 1 and the u term is B_0+B_0²=0. For j≥2, the u^j coefficient is B_(j−1) plus an expression only in A and B_0,...,B_(j−2): its only new term is A_0 B_(j−1) in uAB. Thus for any fixed A and fixed B_0, every prescribed norm 1 mod u² has a unique formal B with that initial bit. At a finite duration T≥3, set n=floor(T/2); the coefficients of u²,...,u^n are independent fair bits even after conditioning on A and B_0 when h is uniform among the unit t-jets. No formal-lift ambiguity affects these coefficients.

Put nu=v_u(1+N(h)). Fix either parity of width, writing epsilon=(L+1) mod 2. The first Smith exponent is s=1 when B_0=epsilon, otherwise zero, independent of the random norm jet. For T=2n, the nullity is s+min(n,nu−s). For T=2n+1 the minimum-of-minors formula simplifies to min(n+1,nu) for **every** unit h and both widths: the first row is divisible by u; when s=0 the second row has a unit; and when s=1 the upper-right entry has valuation exactly one. This gives exactly the cap n+1 in either case.

For a uniformly chosen unit feedback law the nullity D therefore has the following law, for either width parity:

    T=2n, n>=2:
        Pr(D=j)=2^(1-j), 2<=j<n
        Pr(D=n)=3*2^(-n); Pr(D=n+1)=2^(-n)
    T=2n+1, n>=1:
        Pr(D=j)=2^(1-j), 2<=j<=n
        Pr(D=n+1)=2^(1-n).

At T=8 the counts over the 128 unit feedback laws are 64, 32, 24, 8 for nullities 2, 3, 4, 5. Thus no unit feedback law at T≥3 gives unique traces whenever a suffix passes (at least four traces survive), while a strict delay always has exactly one. This is a law over **feedback choices**, not over primes or selected suffixes. Checked 131,064 rank cases by direct elimination at both parities and durations from 3 through 16: the columns are t^i(z^(−L−1−i)+h) for i=0,...,T−1.

## Finite integer replay

Through prime 100,000, at initial width 64, feedback h=t admits all 9,455 eligible suffixes and matches 43 actual integer trace pairs; h=1+u admits 2,332 and matches 37; equality admits 584 and matches 34. None of the 43 strict one-step delays or 37 corrected equalities had composed charge ≤2. By contrast h=0 admits all suffixes, matches 29 actual pairs, and has six such cheap packets. These tests reject a nonbinary incoming integer and do not infer prime randomness or an infinite supply.

## Three archive transfers

- [Frozen torus-knot flow](https://github.com/eliottcassidy2000/math/blob/228fa8278e3997e7e8dfe2d1b2709e57a691b43c/05-knowledge/results/frozen_flow_torus_knots_prime_codes_20261130/README.md): imposing a time return gives exact cyclic-cover coinvariants, retaining torsion invisible in a rational diagonalization. Feedback here also closes a return, but its residual invariant is the truncated norm and Smith valuation, not knot homology.
- [Egyptian-fraction runner bridge](https://github.com/eliottcassidy2000/math/blob/e675c85374c374da136e85a1a2919fceb0652404/07-reflections/lrc-egyptian-q-bridge-s397.md): the divisor congruence turns a reciprocal split into a residue test; converting the feedback condition to invariant coordinates similarly permits a direct coefficient-by-coefficient existence test. Neither conversion proves the arithmetic sources realize uniformly distributed witnesses.
- [Metagraph Ihara calculation](https://github.com/eliottcassidy2000/math/blob/52d1bbe402dacc028d4b2d056d2912f2b3152cbb/07-reflections/the-metazeta-ihara-zeta-of-the-metagraph-cycle-rank-is-the-staircase-opus-20260630.md): the computed cycle ranks 2 and 19 belong to the marked metagraphs, not to the underlying complete boards. Likewise the rank here belongs to the supplied feedback law and cutoff, not to the prime wall.

## Prime replay

```js
function scan(N=100000,T=8){
 const mask=255, mul=(a,b)=>{let y=0;for(let j=0;j<T;j++)if(b>>j&1)y^=a<<j;return y&mask;};
 const p=[1],q=[1];for(let j=0;j<520;j++){p.push(mul(p.at(-1),3));q.push(mul(q.at(-1),255));}
 const hlist=[1,2,253,0],W=[64,65,512,513];
 const B=W.flatMap(w=>hlist.map(h=>{const v=new Uint16Array(256);for(let c=0;c<256;c++){let y=mul(p[w],mul(h,c));for(let i=0;i<8;i++)if(c>>i&1)y^=(q[i+1]<<i)&mask;v[y]++;}return {w,h,v,possible:0,real:0,tail:[],low:0};}));
 const s=new Uint8Array(N+1),P=[];for(let n=2;n<=N;n++)if(!s[n]){P.push(n);for(let j=n*n;j<=N;j+=n)s[j]=1;}
 const A=new Int32Array(P.length);let L=0;function pc(x){let c=0;for(;x;x&=x-1)c++;return c;}
 for(let i=2;i<P.length;i++){let x=(P[i]-P[i-1])/2,hot=-1;for(let j=0;j<L;j++){const o=A[j];A[j]=x;if(x>1)hot=j;x=Math.abs(x-o);}if(x>1)throw Error("apex");A[L++]=x;
  for(const b of B){
   for(const a of b.tail){const c=A[a.m];if(c>1){a.k=9;continue;}a.c|=c<<a.k;a.r|=x<<a.k;if(++a.k===8&&mul(b.h,a.c)===a.r){b.real++;let U=0,V=0;for(let j=0;j<8;j++){if(a.c>>j&1)U^=p[j];if(a.r>>j&1)V^=p[j];}b.low+=pc(U)+pc(V)<=2;}}
   b.tail=b.tail.filter(a=>a.k<8);if(L<2*b.w||i+8>=P.length)continue;const m=L-b.w;if(hot>=m)continue;let z=0;for(let j=0;j<b.w;j++)if(A[m+j])z^=p[j];if(!b.v[z])continue;b.possible++;b.tail.push({m,k:0,c:0,r:0});
  }
 }
 return B.map(({w,h,possible,real,low})=>({w,h,possible,real,low}));
}
console.log(scan());
```
