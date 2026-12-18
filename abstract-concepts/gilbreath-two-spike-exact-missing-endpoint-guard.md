# An omitted endpoint in the two-spike tape can force a new prime guard

Use the [two-spike atlas card](./fermat-gilbreath-two-spike-first-zero-lag.md) and the [uniform admissibility proof for C=15,d=3](https://github.com/eliottcassidy2000/math/blob/e6418939e2e789957f02b8b3828c1fc039a32d92/research/gilbreath-two-spike-quadratic-span-uniform-prime-wheel.md). That proof makes the listed prime endpoints admissible at every depth K, without a growing primorial. Forcing an *unlisted* point composite is a different problem: a guard prime p is usable at a marked hole if assigning that hole to residue zero leaves every listed endpoint nonzero mod p.

Write Q(j)=3j(j+9)/2 in half-offset units and s=Q(K+1). For K≥12, the base and late-edit lists both have the omitted point s, between Q(K) and s+6. The early-edit list has the corresponding hole s+6, between Q(K)+6 and s+12. Doubling every offset to return to prime units leaves the odd-prime test unchanged; p=2 can never be a guard.

- **Base and late edit:** the usable primes for this hole are exactly those in [K+6,K+9], together with every prime p>2K+10.
- **Early edit:** they are exactly those in [K+6,K+11], together with primes p>2K+10 not dividing either s+6 or s−9.
- In particular, at every K≡26 mod 30 in this range, the common four-integer window consists only of composites. The base and late edit then need a guard prime strictly greater than 2K+10 for this one hole. If one wants a prime usable separately in all three windows, with their local starting residues chosen separately, at most the first three primes beyond 2K+10 are needed. This is not a claim that three different starting residues can be enforced by one residue choice.

**Proof.** A guard exists exactly when the prime divides none of the differences between the hole and a listed endpoint. At the base/late hole the common prefix gives
```
s−Q(j) = (3/2)(K+1−j)(K+10+j),  0≤j≤K.
```
Thus (at p≥5) the relevant factor ranges are [1,K+1] and [K+10,2K+10]. The listed end corrections add differences 6 and 24 or 30; they introduce no prime beyond 5. Every prime up to K+1 is blocked. For a candidate between K+2 and K+5 its double lies in the second range (K≥12), so it is blocked. Between K+6 and K+9 it and its multiples miss both ranges. A prime in the second range is itself blocked, and primes larger than that range never divide an endpoint difference.

For the early edit the shifted prefix starts at j=2, so the factor ranges become [1,K−1] and [K+12,2K+10]. Doubling blocks the remaining primes through K+5. The four exceptional endpoints omitted by this prefix produce differences s+6, s−9, 6, and 24. To check candidates p=K+t for 6≤t≤11, substitute K≡−t into (2/3)(s+6)=K²+11K+14 and (2/3)(s−9)=K²+11K+4. For t=6 the residues are −16 and −26 (the prime p≥18 divides neither); for t=7 they are −14 and −24 (the prime p≥19 divides neither); for t=8,9,10,11 they are nonzero integers of absolute value at most 20, smaller than any candidate prime (at t=8, p=20 itself is not prime). Above 2K+10, each of s+6 and s−9 has at most one prime divisor, since each is smaller than (2K+10)². This yields the three-prime fallback. Finally at K≡26 mod 30, K+6 and K+8 are even, K+7 is divisible by 3, and K+9 by 5.

**Replay.**
```js
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2}
for(let K=12;K<=1000;K++){
 const Q=j=>3*j*(j+9)/2,s=Q(K+1);
 const B=Array.from({length:K+1},(_,j)=>Q(j)).concat(s+6,s+24,s+30);
 const A=[0,15,...Array.from({length:K-1},(_,j)=>Q(j+2)+6),s+12,s+30];
 for(let p=3;p<=2*K+100;p+=2)if(prime(p)){
   const base=B.every(e=>(e-s)%p!==0);
   const early=A.every(e=>(e-s-6)%p!==0);
   const u=(p>=K+6&&p<=K+9)||p>2*K+10;
   const v=(p>=K+6&&p<=K+11)||p>2*K+10&&(s+6)%p!==0&&(s-9)%p!==0;
   if(base!==u||early!==v)throw Error([K,p]);
 }
}
```
The statement is about forcing a factor by one congruence at a specific omitted site, not the actual least factor of every realization. It neither establishes a prime tuple nor transfers to the prime-2 wall.


## Three holes in one early-edit window: the exact joint guard count

In the early-edit list, retain the two small half-offset holes 6 and 21 as well as the tail hole s+6. There must be **three different guard primes** if K+10 and K+11 are both composite, and **exactly two suffice** if either is prime. This is only the count to guard these three named sites, not all the intervening sites of the template.

At hole 6, the shifted prefix differences are Q(j) for 2≤j≤K; the factors j and j+9 fill [2,K] and [11,K+9]. The four exceptional differences have absolute values 6,9,s+6,s+24. Thus a usable prime must be >K+9 and avoid divisibility of s+6,s+24. At hole 21, the prefix differences are Q(j)−15=(3/2)(j−1)(j+10); they block all primes up to K+10, with further exceptions from s−9 and s+9. These two initial holes cannot share a prime because their difference is 15.

To share a prime with the tail, the first hole additionally requires p|s=(3/2)(K+1)(K+10). Only a prime K+10 can do that above its cutoff. The second hole instead requires p|(s−15)=(3/2)K(K+11), so only a prime K+11 can work. Both candidates pass the listed endpoint tests when prime, by the preceding formulas. Every other hole can get a distinct sufficiently large prime, and the choices then combine by CRT. For example, K≡4 mod 6 makes K+10 even and K+11 divisible by 3, giving an infinite three-guard class (K≥12).

Direct replay at K=12,…,1000 checked 178,071 prime/depth combinations. It found 322 depths needing two guards and 667 needing three. In the replay, two holes can share a prime only when they are congruent as well as each individually guardable.

```js
for(let K=12;K<=1000;K++){
 const Q=j=>3*j*(j+9)/2,s=Q(K+1),D=[6,21,s+6];
 const A=[0,15,...Array.from({length:K-1},(_,j)=>Q(j+2)+6),s+12,s+30];
 const J=[];
 const isPrime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2;};
 for(let p=3;p<=2*K+100;p+=2)if(isPrime(p)){
   const h=D.map(x=>A.every(e=>(e-x)%p!==0));
   if(h[0] !== (p>K+9&&(s+6)%p!==0&&(s+24)%p!==0)||
      h[1] !== (p>K+10&&(s-9)%p!==0&&(s+9)%p!==0))throw Error("single guard");
   if(h[0]&&h[1]&&15%p===0)throw Error("initial sharing");
   if(h[2]&&((h[0]&&s%p===0)||(h[1]&&(s-15)%p===0)))J.push(p);
 }
 if(J.join()!==[K+10,K+11].filter(isPrime).join())throw Error([K,J]);
}
```
