# All seven standard guards are forced in every finite cover of size at most 95

The [signed-witness atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/909d5d3f67222b6ccdb654d2595358ca9b5b1e38) forced 37 alone in covers of 78,557 with at most 25 primes. Using its gcd test simultaneously in all seven private residue classes gives a stronger certificate without factoring the large witness integers.

**Theorem.** If a finite bank covers all positive exponents of 78557·2^n+1 and omits s of Selfridge’s seven primes 3,5,7,13,19,37,73, it has at least 7+89s distinct primes. Hence every cover of size at most 95 contains all seven. In particular the classical bank is the unique minimum-size bank for this multiplier. This is not an all-size statement and does not exclude smaller Sierpiński multipliers.

For each named prime p, choose a private residue c modulo 36: (p,c)=(3,0),(5,9),(7,7),(13,11),(19,15),(37,27),(73,3). For nonnegative r≡−c mod 36, the signed witness 78557+2^r has p as its only odd divisor from the standard bank. For a finite covering bank the signed constraint follows by taking a positive exponent congruent to −r modulo the common period. Strip p and 2. The replay below selects 90 nontrivial residuals in each private class, **pairwise coprime across all seven classes**, not just within one class. If p is absent the bank must spend 90 different exterior primes for that class, and those cannot be reused for another omitted prime. Add the 7−s named primes already present to obtain the bound.

In the deterministic replay, 630 residuals undergo gcd comparisons, all adopted exponents at most 6588. The final exponents in the seven classes are 6588,5859,5429,4849,5169,5193,5145 in order. No primality testing or factorization of residuals is assumed.
```js
const B=[[3,0],[5,9],[7,7],[13,11],[19,15],[37,27],[73,3]];
const K=78557n, Q=B.map(([p,c])=>({p:BigInt(p),r:(36-c)%36,rs:[]}));
const res=[];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
for(let j=0;j<90;j++) for(const q of Q){
  let ok=false;
  for(;q.r<=6588;q.r+=36){
    let x=K+(1n<<BigInt(q.r));
    for(const s of Q)if((x%s.p===0n)!==(s===q))throw Error("not private");
    while(x%q.p===0n)x/=q.p;
    while(x%2n===0n)x/=2n;
    if(x<=1n||res.some(y=>gcd(x,y)!==1n))continue;
    q.rs.push(q.r);res.push(x);q.r+=36;ok=true;break;
  }
  if(!ok)throw Error("length");
}
if(res.length!==630||Q.map(q=>q.rs.at(-1)).join()!=="6588,5859,5429,4849,5169,5193,5145")
  throw Error("terminal exponents");
```
This certificate uses enough signed rows to force *prime identities*. The OR or XOR of the seven masks, or a Rule-90 trajectory of either, reads a different invariant.
