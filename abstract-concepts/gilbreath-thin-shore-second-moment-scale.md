# Removing the long cycle exposes a second torsion scale

Start from [the rare long-cycle moment law](https://github.com/eliottcassidy2000/abstract-structures/blob/5b1a69cdd710cbf5daf701e2e5e0af4f1157fce2/concepts/marked-path-jet-comparison/gilbreath-thin-shore-torsion-moments.md). In the full two-matching model on shores of size n, H is the gcd of cycle lengths of a uniform derangement. The n-cycle is the whole leading excess mean. Once that component is removed, exact divisibility of n reappears in the next scale.

## Each macroscopic order has a two-cycle limit

For a fixed integer k>=2, as n tends to infinity through multiples of k,
```
n^2 Pr(H=n/k) -> e k R(k),
R(k)=sum_{1<=a<k, gcd(a,k)=1} 1/a .
```
If k does not divide n, there is no atom of size n/k. At even n the largest nontrivial order below n is n/2, reached only by two cycles of length n/2 and with probability asymptotic to 2e/n². At multiples of three, the atom n/3 has leading mass (9/2)e/n². This distinguishes the second-scale profile even along sequences with the same leading moment.

Put d=n/k. Under uniform permutations, any cycle-length multiset with multiplicities m_j at lengths d j has probability product_j ( (d j)^m_j m_j! )^(−1). For n large, d>=2 so restricting to derangements only multiplies it by n!/D_n -> e. Exact order d requires the normalized lengths j to have gcd 1. One cycle cannot do so for k>=2. The two-cycle contribution is (1/(2d²)) sum_{a<k,gcd(a,k)=1}1/[a(k−a)] = R(k)/(k d²); higher cycle counts have probability O_k(d^−3). This proves the limit.

## Uniform subleading moment for exponents s>2

For every fixed real s>2,
```
E[H^s ; H<n] / n^(s−2)
  = e sum_{k|n,k>=2} R(k)/k^(s−1) + o(1).
```
The error tends to zero uniformly over n's divisor profile. In particular, the normalized moment tends to zero along primes, but along even n its lower limit is at least e*2^(1−s). It is not a universal constant even though the removed n-cycle has universal leading amplitude.

To justify the divisor sum rather than only termwise convergence, take d=n/k. The total probability of a gcd divisible by d *without* the n-cycle equals (n!/D_n)(P(n,d)−1)/n, where P is the divisor product in the earlier moment law. For k<=n/(log n)^2, the elementary bound log P<= (k/n)(1+log k) gives n² Pr(H=n/k) <= A k log(2k) for an absolute A (for large n). Weighted by k^(−s), that bound is summable over all integers k for s>2. For k>n/(log n)^2 the actual order is at most (log n)^2, and the total moment of all those events is bounded by (log n)^(2s)=o(n^(s−2)). First truncate k at any fixed bound and apply the two-cycle limit uniformly over that finite set, then let the bound grow. This proves the formula with the indicated normalization. The calculation samples finite masks, not consecutive prime gaps.

## Exact examples and replay

For n=12, H=6 arises only from lengths 6+6; H=4 arises from lengths 4+8 or 4+4+4. The following recurrence counts permutations with every cycle length a multiple of d, then subtracts all proper refinements of gcd. It checks both exact identities and H=n at all tested n.

```js
const fact=[1n];for(let i=1;i<=80;i++)fact.push(fact.at(-1)*BigInt(i));
function divCount(n,d){
 let a=Array(n+1).fill(0n);a[0]=1n;
 for(let i=1;i<=n;i++)for(let j=d;j<=i;j+=d)a[i]+=fact[i-1]/fact[i-j]*a[i-j];
 return a[n];
}
for(let n=2;n<=80;n++){
 let E=Array(n+1).fill(0n);
 for(let d=n;d>=2;d--)if(n%d===0){
  E[d]=divCount(n,d);for(let z=2*d;z<=n;z+=d)E[d]-=E[z];
 }
 if(E[n]!==fact[n-1])throw Error("full cycle");
 if(n%2===0&&n>=4&&E[n/2]*BigInt(n*n)!==2n*fact[n])throw Error("half");
 if(n%3===0&&n>=6){
  const d=BigInt(n/3);
  if(E[n/3]*6n*d*d*d!==fact[n]*(3n*d+1n))throw Error("third");
 }
}
```
