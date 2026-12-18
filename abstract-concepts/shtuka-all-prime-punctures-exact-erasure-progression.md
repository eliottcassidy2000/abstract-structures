# All-prime puncture erasures: the progression costs 2e+2

The [clean all-prime gcd criterion](https://github.com/eliottcassidy2000/math/blob/dd1dfc965e576c30f0e0a100590d0e68c0c9615b/research/absolute-shtuka-puncture-gcd-global-chart-bank-set-cover.md) treats one-deletion charts indexed by their omitted labels. The [cyclic interval bank](https://github.com/eliottcassidy2000/abstract-structures/blob/bd54f028c2df23cd31bc89a7d48ea617b560d661/abstract-concepts/shtuka-cyclic-omitted-interval-chart-erasure-optimum.md) achieves the one-prime optimum on its equidistant board. Here the same bank must certify each prime even after whole charts disappear.

Normalize all labels by subtracting one of them and dividing by their overall difference gcd G. Let B be m chosen omission labels. With at least two survivors, B withstands e erasures at every prime iff

    max_(p prime, r mod p) |B intersect (r mod p)| ≤ m−e−1.

Indeed a survivor set of size m−e fails the gcd test iff a prime divides every survivor difference, i.e. iff it is contained in one residue class. For arbitrary labels the test needs only primes dividing a difference among any fixed e+2 labels of B: at least two of those remain after the erasures, so any offending prime must divide their difference. The test is about physical distinct punctures, not recovery of missing readings.

## Exact arithmetic-progression optimum

For n≥4 equally spaced integer labels and all-prime inference, the minimum is **2e+2** (if n is at least that large; otherwise impossible). This holds also when raw reports must be integral. Normalization gives consecutive integers. Among m omissions one parity class has at least ceil(m/2) members, so if m≤2e+1, removing the minority can force a single parity. A singleton survivor is not a loophole: its unique unconstrained mark has |P_i(a_i)|>G for n≥4 on this board, since among its distances in normalized units one is at least two. The clean theorem gives an integral counterreport in both cases. For the upper bound take 2e+2 consecutive omission labels, partitioned into e+1 disjoint adjacent pairs. At least one pair stays intact after e erasures, and its normalized difference is one. One pair therefore certifies every prime simultaneously.

For the rational-report model at a specified nonempty set of primes with least member p_0, the exact progression cost is instead e+1+ceil((e+1)/(p_0−1)), subject to availability. A residue modulo p_0 contains at least ceil(m/p_0) members, and a consecutive selection has at most that many in every class modulo any specified prime. Solving m−ceil(m/p_0)≥e+1 gives the formula. The factor of two for all primes comes from the normalized prime-2 partition, not from taking two separate physical banks at each prime.

## Historical cross-checks

- [Beatty–Pell address and carry](https://github.com/eliottcassidy2000/math/blob/663eb4b8a3546949272e0067e1dfaaf0aabce2ec/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md): normalization by the ambient gcd, not merely the visible first digit of the labels, exposes the live parity coordinate.
- [Cayley–Delannoy pattern transfers](https://github.com/eliottcassidy2000/math/blob/663eb4b8a3546949272e0067e1dfaaf0aabce2ec/04-computation/non_tournament_apps_s115.py): consecutive-position constraints give a cheap explicit certificate here. Disjoint adjacent pairs witness survival; the exact criterion itself works even for banks with no such adjacent pairs.
- [Golay symmetry-constrained banks](https://github.com/eliottcassidy2000/math/blob/663eb4b8a3546949272e0067e1dfaaf0aabce2ec/05-knowledge/results/cauchy_golay_decimal_symmetry_sharp_three_bank_coverage_20261212.md): the archive distinguishes keeping the same bank from changing it between roles. Likewise choosing two punctures anew at each prime is cheaper than requiring one bank to work at every prime under erasure.

No claim about global shtuka descent or the general b-site all-prime erasure optimum. The replay tested 16,431 candidate banks on progressions of 4–12 positions.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function* sets(A,k,i=0,S=[]){if(!k){yield S;return;}for(let j=i;j<=A.length-k;j++)yield* sets(A,k-1,j+1,[...S,A[j]]);}
let checks=0;
for(let n=4;n<=12;n++)for(let e=0;e<n;e++){
 const x=Array.from({length:n},(_,i)=>3+7*i);
 let best=Infinity;
 for(let m=e+2;m<=n;m++){
  for(const B of sets(x,m)){
   let pass=true;
   for(const D of sets(B,m-e)){
    if(D.slice(1).reduce((d,z)=>gcd(d,z-D[0]),0)!==7){pass=false;break;}
   }
   checks++;
   if(pass){best=m;break;}
  }
  if(best!==Infinity)break;
 }
 if(best!==(2*e+2<=n?2*e+2:Infinity))throw Error([n,e,best]);
}
console.log(checks);
```
