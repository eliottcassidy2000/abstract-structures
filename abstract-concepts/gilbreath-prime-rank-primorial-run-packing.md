# Prime-rank mismatch counts by primorial packing of periodic runs

The [terminal-collar rank-shift bound](https://github.com/eliottcassidy2000/math/blob/07e815d9a1caa1c6aa0e90b731dc4445ea098358/research/gilbreath_terminal_prime_collar_rank_skip_wheel_bound_20261214.md) excludes one long unbroken periodic piece. Here a physical span budget pays for **all** long pieces collectively. The resulting quantitative mismatch count concerns actual consecutive primes, not independently chosen wheel words. It applies to full gaps and sufficiently fine growing moduli, **not** to a fixed half-gap parity bit.

## Finite packing inequality

Let p_0<...<p_n be a block of consecutive primes, g_i=p_(i+1)−p_i, Δ=p_n−p_0, and 1≤h<n. There are Q=n−h comparisons g_i versus g_(i+h). In the exact test mark a comparison bad if the gaps differ. In a modular test modulo M, also mark it bad if the first gap exceeds M. Write b for the resulting number of bad comparisons. For any integer K≥1 with K+1<p_0, let P be the product of all primes ≤K+1. Then
```
Q+1 ≤ (b+1)hK + (1+1/K) hΔ/P.
```

To prove it, remove the bad starts and partition the remaining starts into at most b+1 maximal runs. In a run of t starts beginning at index a, the word of gaps g_a,...,g_(a+t−1) is exactly h-periodic on its overlap: exact comparisons say so, and in the modular case both gaps inside that run are in [1,M], where reduction is injective. Put j=floor(t/h). If j≥K, the genuine labels p_a,p_(a+h),...,p_(a+jh) form a progression of step S=g_a+...+g_(a+h−1). For each prime ℓ≤K+1, the progression has at least ℓ labels, all larger than ℓ. If ℓ did not divide S it would hit zero mod ℓ, which is impossible. Thus P divides S, and this run spends at least jP physical span. Its comparison count is t<(j+1)h≤(1+1/K)jh. Summing over long runs is legal because their constituent gap-index intervals are disjoint, so they spend at most Δ in total. Short runs contribute at most hK−1 each. Adding the b removed starts proves the bound.

## Consequences on true prime intervals

Take primes in [X,2X], so n is asymptotic to X/log X. For h≤n/2, choose K with the primorial P≥8hΔ/Q. The prime-number and Chebyshev product estimates (see [Dusart](https://arxiv.org/abs/1002.0442)) allow such a K=O(log(2+h log X)), with K+1<p_0. Then
```
b+1 ≳ X / (h log X log(2+h log X)).
```
In the modulus test there are at most Δ/(M+1) large-gap starts. Consequently if M is at least a sufficiently large constant times h log X log(2+h log X), the same asymptotic lower count, up to an additive 1, holds for actual discrepancies mod M. A gap discrepancy modulo M implies a label discrepancy at one of its two rank-comparison endpoints, so the label residues have at least half as many discrepancies. Choosing M from powers of two only changes the constant; taking the scale for a largest shift gives one modulus that works simultaneously for all smaller positive shifts in range.

Equivalently, if N denotes the number of prime gaps on the interval, the exact gap tape has Ω_δ(N^δ/log N) mismatches, uniformly for every h≤N^(1−δ), for fixed δ>0 and sufficiently large X. The modular claim is on growing-precision labels or gaps. It does **not** establish any growing lower rate for fixed mod-8 labels or for the mod-2 half-gap tape, and it does not control the integer Gilbreath wall. A lower-precision proof would need an alternative to paying for every gap larger than the modulus.

## Exact audit

The replay checks 135 combinations and 21,262 completed repeated blocks. On the primes in [10^6,2·10^6], the finite inequality certifies at least 392 gap mismatches at rank shift 16 modulo 4096, without having to count the actual 64,994 discrepancies. For exact gap shift 256 it certifies 19, still deliberately much weaker than direct enumeration.

## Three archive transfers

- [Jelonek's constructible Euler gate](https://github.com/eliottcassidy2000/math/blob/5fe78e26dd593951b0b90fadf0c899fd4aba325f/01-canon/theorems/THM-3560-jelonek-euler-gate-monomial-target-shear-no-go.md): partition into strata before assigning a global charge. Here short and long runs pay against different budgets; no average gap estimate is assumed locally.
- [Tournament dipole law and native distance](https://github.com/eliottcassidy2000/math/blob/f82e3e6c72f438716c0e2139dfc66abd205526ba/01-canon/theorems/THM-4811-arc-strong-connectivity-is-the-exact-complement-distance-to-the-nonstrong-locus-black-refinement-and-the-dipole-law.md): a local obstruction has a useful global count only with the correct physical cut budget. Here disjoint intervals spend a common total span instead of presumed independent wheel probabilities.
- [Six-core forbidden tournament grammar](https://github.com/eliottcassidy2000/math/blob/97591b16c4d083b5556c80af6503e2d7bc3dccad/05-knowledge/results/session244_even_gap_anchoring_20261110/logic/ROUND3.md): a local obstruction follows from charging the finite witness rather than claiming full global realization. Here a full phase traversal through one small prime forces the primorial payment; it certifies nonperiodicity, not the target wall value.

```js
function sieve(N){const s=new Uint8Array(N+1), p=[];for(let i=2;i<=N;i++)if(!s[i]){p.push(i);if(i*i<=N)for(let j=i*i;j<=N;j+=i)s[j]=1;}return p;}
const P=sieve(2000000), records=[];let cases=0, runs=0;
for(const X of [256,1024,8192,65536,1000000]){
 const A=P.filter(z=>z>=X&&z<=2*X),n=A.length-1,d=A.at(-1)-A[0],g=A.slice(1).map((z,i)=>z-A[i]);
 for(const h of [1,2,5,16,64,256])if(h<n)for(const M of [8,32,256,4096,Infinity]){
  let b=0,m=0,hot=0,labels=0,c=0,a=0;
  for(let i=0;i<n-h;i++){
   const fail=M===Infinity?g[i]!==g[i+h]:(g[i]-g[i+h])%M!==0, big=g[i]>M;
   m+=fail;hot+=big;b+=fail||big;
   if(fail||big){c=0;a=i+1;}else if(++c%h===0){
    const k=c/h,S=A[a+h]-A[a];for(const p of P){if(p>k+1)break;if(S%p)throw Error("primorial");}runs++;
   }
  }
  if(M!==Infinity){
   for(let i=0;i<=n-h;i++)labels+=(A[i+h]-A[i])%M!==0;
   if(m>2*labels)throw Error("difference mismatch");
  }
  let best=0,ks=0,prod=1,j=0;
  for(let K=1;K<35&&K+1<A[0];K++){
   while(P[j]<=K+1)prod*=P[j++];
   const bd=Math.ceil((n-h+1-(1+1/K)*h*d/prod)/(h*K))-1;
   if(bd>b)throw Error("packing");
   if(bd>best){best=bd;ks=K;}
  }
  cases++;
  if(X===1000000&&((h===16&&M===4096)||(h===256&&M===Infinity)))records.push({X,n,h,M,b,m,hot,labels,best,ks});
 }
}
console.log({cases,runs,records});
```
