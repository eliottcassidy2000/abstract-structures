# A frozen prime bank has a last shared square-sum exit

**Atlas inputs.** The [square-sum endpoint card](../concepts/square-sum-endpoints/README.md) keeps actual endpoint labels, the [first-25 arithmetic atlas](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/first25_prime_pi_840_clock_20261204/README.md) exhibits 43+101=12², and the [Ogg hostile control](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session32_square_monster_20261023/PRIME_BLOCK_CARDINALITY_HOSTILE.md) shows that replacing ranks by primes changes the graph. This test freezes **all** first 25 primes and adds a candidate prime one at a time. It does not repaint the arithmetic after relabeling.

The isolated ports within the bank are exactly 37,43,67. Their first outside neighbors, respectively, are 107,101,257. No prime can serve two of those three ports, at any height: odd-prime square-sum neighbors must lie in the opposite class modulo four, separating 37 from the other two. To meet both 43 and 67 the corresponding even squares would have to differ by 24, congruent to 8 modulo 16, which is impossible. This also proves that a three-prime repair of those three isolated ports is minimal, not simply the first found by a range scan. An exit is allowed to make other contacts in the original bank: 107 also meets 89.

**Exact result for every shared exit.** For any two fixed distinct integer labels a<b, a common square-sum neighbor q has x²=q+a and y²=q+b with y>x≥1. Thus write b−a=uv with u=y−x, v=y+x, 0<u<v, u≡v mod 2. For each factor pair there is only the candidate
```
q = ((v−u)/2)² − a.
```
Conversely every integral candidate with the right distinctness and sign gives exactly the two contacts, and primality is tested separately. There are finitely many candidates even when one lets q range over all positive integers. For the first 25 primes, the complete list of prime exits q>97 meeting at least two bank members is:

| q | bank contacts |
|---:|---|
| 107 | 37,89 |
| 113 | 31,83 |
| 137 | 7,59 |
| 167 | 2,29,89 |
| 173 | 23,83 |
| 227 | 29,97 |
| 251 | 5,73 |
| 311 | 13,89 |
| 317 | 7,83 |
| 359 | 2,41 |
| 479 | 5,97 |
| 839 | 2,61 |
| 1223 | 2,73 |
| 1847 | 2,89 |
| 2207 | 2,97 |

In particular 167 is the **only** outside prime reaching three bank ports, and 2207 is the last reaching two. Beyond it, a single new prime has at most one edge into the unchanged bank. No assertion says every isolated prime port in a larger bank eventually gets an exit. Here are the finite replay and the complete-factor stopping rule:

```js
function prime(n) {
  if (n < 2) return false;
  for (let d=2;d*d<=n;d++) if (n%d===0) return false;
  return true;
}
const bank=Array.from({length:98},(_,i)=>i).filter(prime);
const sq=n=>Number.isInteger(Math.sqrt(n));
const isolates=bank.filter(a=>bank.every(b=>a===b||!sq(a+b)));
const exits=isolates.map(a=>{
  for(let q=98;q<=257;q++) if(prime(q)&&sq(a+q)) return [a,q];
  throw Error("missing isolate exit");
});
const shared=new Map();
for(const a of bank) for(const b of bank) if(b>a){
  const D=b-a;
  for(let u=1;u*u<D;u++) if(D%u===0){
    const v=D/u;
    if((v-u)%2) continue;
    const q=((v-u)/2)**2-a;
    if(q<=97||!prime(q)) continue;
    if(!shared.has(q)) shared.set(q,new Set());
    shared.get(q).add(a); shared.get(q).add(b);
  }
}
console.log(exits, [...shared].sort((a,b)=>a[0]-b[0])
  .map(([q,t])=>[q,[...t].sort((a,b)=>a-b)]));
```

## What transfers and what breaks

The [three-contact elliptic selector](three-square-contacts-residue-coset-placement.md) can make repeated three-contact insertions up to a common square scaling of its rational seed. Fixed literal primes admit no such scaling within the prime alphabet; the divisor ceiling is a quantified failure of that transfer. Moreover **the square-sum graph on all primes is bipartite**, with odd primes split by their class modulo four and with 2 on the side of the 1-mod-4 primes: an odd square is 1 mod 8, so every odd neighbor of 2 is 7 mod 8. The graph therefore contains no triangle, making it unusable as a literal triangle-supported host for [Erdős #600](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean). This is a direct negative test, not a conclusion about adding other relations or switching to a labeled carrier.
