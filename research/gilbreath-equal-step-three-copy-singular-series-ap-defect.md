# Equal-step Gilbreath words: the third copy detects an AP count

The shared and independent circle models separate two ways of randomizing internal phase. This note instead keeps one actual integer step and averages its **prime-tuple singular series**. It extends the [cap-eight short-arc analysis](https://github.com/eliottcassidy2000/abstract-structures/blob/9ae5b85ce09285884f438843a31e38a8f89c85e8/research/gilbreath-cap8-equal-train-exact-primorial-cutoff.md) in the direction suggested by the [independent-phase comparison](https://github.com/eliottcassidy2000/math/blob/a6893bba15f762db1dd2412c6b5edd69d1de5c2d/research/gilbreath-distant-copy-density-independent-internal-phase-cost.md). The [prime-gap atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/3b8844a748d88b9a335c3d996b4742746fc34261/concepts/prime-gap-admissibility/archive-notes.md) distinguishes admissibility from actual prime occurrence; neither the circle result nor the local factors alone give occurrence.

Let H be the full-coordinate offsets of one word, s=|H|, L=max H−min H, and take k=2 or 3 disjoint copies H+jD with D>L. Write S_k(D) for the usual Hardy–Littlewood singular series of this fixed tuple of ks distinct offsets, and S(H) for one copy. For each prime p let R be the image of H in F_p, n=|R|, and T_p=|{(a,b,c)∈R³:a+c=2b}|, including constant triples and counting both orientations. Averaging the local factors over D mod p gives:

* k=2: the local factor of S(H)² at **every prime**.
* k=3 and p odd: the averaged factor is
  `(1−3n/p+(3n²−T_p)/p²)(1−1/p)^(-3s)`.
* k=3 and p=2: the averaged factor is
  `(1−n/p)²(1−1/p)^(-3s)` at p=2 because the first and third bases coincide.

Indeed, with x and D uniform mod p, the two starts (x,x+D) are uniform independently, and for three copies every pair is independent at odd p. Three hits occur in precisely T_p of the p² choices. Use −R rather than R for the forbidden bases; the count does not change. The cubic defect from the cube of a single factor is proportional to `n³/p³−T_p/p²`. This is exact, not a probabilistic independence assumption.

For the three forward fold-39 cap-eight words in the linked short-arc source, all have 41 marks, full span 188, and T_p=231,221,231 respectively for p>376; reversal does not change T_p. The strict cutoff here prevents wraparound in a+c−2b. Thus the middle word has an exact advantage of `10/p² (1−1/p)^(-123)` in **each such local factor**; this makes no claim about whole-product ordering, where the smaller primes also count. For a fixed step congruence D≡d₀ mod Q, average only over that residue at p|Q; all other factors are unchanged. In particular, D≡0 mod p uses the one-copy numerator 1−n/p, not the independent numerator.

## Mean and unconditional upper bound

As Y→∞ the mean `Y⁻¹∑_{L<D≤Y} S_k(D)` equals the product of the indicated averaged factors in the limit. For completeness, truncate the product at z=c log Y with c a sufficiently small positive constant, so the modulus P_z=∏_{p≤z}p is at most Y^(1/2) by the elementary Chebyshev bound. By CRT the truncated mean over complete periods is the product of the local averages. The incomplete period contributes O(P_z (log z)^(ks)/Y), using Mertens' product bound for the maximum truncated factor. For p>z, unless p divides the nonzero product Δ(D) of all pairwise differences of offsets, the logarithm of the local factor is O_k,H(p^-2). Otherwise its absolute logarithm is O_k,H(1/p), and the total over exceptional p>z is at most O_k,H(log|Δ(D)|/(z log z))=O_k,H(1/log log Y), uniformly in D. The tail is therefore 1+o(1) uniformly (zero factors are already in the truncated part). The averaged local factors for large primes are 1+O_k,H(p^-2), proving product convergence. For fixed Q the same argument uses the lcm of P_z and Q and the normalization by the number of allowed steps.

Consequently, uniformly for L<Y≤X/4, the number of pairs (x,D) with X≤x≤2X, L<D≤Y, and all points x+jD+a prime is `O_H(XY/(log X)^(ks))`. Apply the fixed-tuple [Selberg upper-bound sieve, Lemma 2.3](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-hardy-littlewoodchowla-conjecture-on-average/C19085D31D180641DCE8C6208B5061DA) to each D and sum the bounded mean; shifting the variable by X puts the count in the lemma's range with a comparable ambient length. A zero local factor excludes all sufficiently large x since any covering prime is ≤ks. This bounds actual consecutive-prime occurrences as a subset, with exponent 123 for three cap-eight copies. It does not show existence, control which intervening offsets are composite, or prove the Gilbreath wall.

## Three archive transfers

* [The zero-removed Fibonacci line](https://github.com/eliottcassidy2000/math/blob/ab756477c6eeb25f5ced6e61272dcd2cb325d198/04-computation/experiments/fibonacci_two_copies_20260926.py): matching all integer samples does not determine the real interpolation. Here matching every pair law does not determine the three-copy law; T_p is the first extra read.
* [Aliquot factor-pair compression](https://github.com/eliottcassidy2000/math/blob/ab756477c6eeb25f5ced6e61272dcd2cb325d198/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/independent/checkpoint1/check.py): the check keeps the product relation as well as the sum. Here the analogous witness is the shared midpoint, not three independently counted residues.
* [Frieze coordinates for Collatz reset two](https://github.com/eliottcassidy2000/math/blob/ab756477c6eeb25f5ced6e61272dcd2cb325d198/05-knowledge/results/frieze_collatz_reset2_20261007.md): positive Plücker reads still need a terminal coordinate to recover the word. Here local block counts still need the extra progression count; even that does not recover actual prime occurrence.

## Replay

```js
const W=["1212313212331333234231243242313321234321",
"1212313212331333234233432423133212342121",
"1233132123313332342312432423133212342121"];
function triples(R,mod) {
 const n=new Set(R);
 return R.reduce((t,a)=>t+R.filter(b=>n.has(mod(2*b-a))).length,0);
}
let checked=0;
for(const [i,w] of W.entries()){
 let H=[0];for(let g of w)H.push(H.at(-1)+2*Number(g));
 if(H.length!==41||H.at(-1)!==188||triples(H,x=>x)!==[231,221,231][i])throw Error("word");
 for(let p=2;p<=313;p++){
  if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(i=>p%i===0))continue;
  let m=x=>((x%p)+p)%p, R=[...new Set(H.map(m))], n=R.length;
  for(let k of [2,3]){
   let actual=0;for(let d=0;d<p;d++){
    let u=new Set();for(let a of R)for(let j=0;j<k;j++)u.add(m(a+j*d));
    actual+=p-u.size;
   }
   let expected=k===2||p===2?(p-n)**2:p*p-3*n*p+3*n*n-triples(R,m);
   if(actual!==expected)throw Error([i,k,p,actual,expected]);
   checked++;
  }
 }
}
console.log(checked); // 390 local factor checks
```
