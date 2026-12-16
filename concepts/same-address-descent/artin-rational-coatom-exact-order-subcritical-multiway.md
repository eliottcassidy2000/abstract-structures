# Exact-order cost of a multiway rational coatom collision

Use the [subcritical Hamming-star classification](https://github.com/eliottcassidy2000/math/blob/49567970483621aabfdeca5430e051711e9df76d/research/fermat-artin-rational-coatom-multiway-star-thresholds.md) for the rational permutation-character difference lattice. Retain rank and every divisor trace except those at m/p for p in S. Now require that **each rival operator have order exactly m**. For r≥3 and r−1≤|S| set

```
A_r = min over J⊂S, |J|=r−1 of
      [ m(1−1/∏_(p∈J) p) + Σ_(odd p∈J) φ(p^v_p(m)) ].
```

If A_r<m, the first exact-order r-way collision has rank A_r. If A_r≥m there is no subcritical exact-order r-way collision. If A_r=m the same witness attains m. This does not give the first rank above m. In the squarefree case the minimum uses the r−1 smallest primes. For example, with m=210 and all coatoms erased, the first exact-order four-way collision is at **209** (the order-dividing threshold is 203); at m=30 the first exact-order triple is at **27**, not 25.

## Exact order as a common padding calculation

A fixed family of translated lattice labels has a unique least common nonnegative multiplicity envelope. Every realization is this envelope plus a single common multiset of extra cyclotomic blocks. Let U consist of the primes whose top prime power is missing from at least one envelope rival. The minimum padding is the sum of φ(p^v_p(m)) for p in U, **except that a cost-one block for 2 can be combined for free with any other required block**. A block serving several primes must have order divisible by their maximal powers, and its dimension is at least the product of the corresponding totients. For integers ≥2 the product is at least the sum when at least two are grouped; a totient of one can occur here only at the maximal prime power 2. Conversely independent prime-power blocks (combining that 2 where possible) attain the stated bound.

## Apply the padding test below m

Write X_p=p·Bernoulli(1/p)−1, with independent coordinates. The envelope for a family of vectors t has multiplicities max_t t·X−t·X for its rivals. A rival misses the top p-power exactly when it is maximizing on **every** state X_p=−1. The ordinary subcritical classification makes any r-point family a centered star, or r leaves of a star without its center.

For a centered star with at least two leaves, every odd arm must have negative sign. Indeed opposite signs on two odd axes give a leaf pair whose cost is at least 2(1−1/3)(1−1/5)>1 in units of m. If all odd signs are positive, project to any two arms (reflect the fair binary variable if needed): E max(0,X_p,X_q)≥1, with minimum at p=2, q=3 by convex ordering. This excludes a subcritical star with a positive odd arm. The binary arm, if present, may be taken **positive** for no change in rank. The odd arm at p then maximizes whenever X_p=−1, so its rival lacks that top p-power. No other rival misses p: if X_p=−1 and all other odd coordinates take their positive values, the p arm can be made the unique maximizer by making the binary variable negative if present. No rival misses 2 in the positive orientation: on X_2=−1 the binary arm never wins over the center; each odd arm loses when its own X_p>0; and the center loses when any odd X_p=−1. A prime outside the chosen axes is not missing since each nonzero multiplicity can be realized with that independent prime coordinate at its top. Therefore the exact cost is the regular star rank plus the displayed sum over odd axes. If the binary arm were negative the same odd top powers are still missing, so it cannot improve the lower bound. This explains why the binary axis, unlike an odd one, does not need padding even when v_2(m)>1.

For a leaf-only family with r≥3 the same opposite-sign pair argument excludes mixed odd signs. All positive odd signs yield, after projecting to three leaves (and reflecting the binary axis if necessary), E max(X_p,X_q,X_l)≥E max(X_2,X_3,X_5)=4/3 by convex order. Thus the odd signs are negative also in this case, and every odd leaf still misses its own top power (its value 1 on X_p=−1 cannot be exceeded by an allowed arm). Discard one leaf coordinate by conditioning as in the star proof; its vertex becomes the center, so the cost is bounded below by that of the corresponding centered star, including its odd-prime padding. Hence leaf-only families cannot lower the formula. The resulting argument applies whenever the rank being ruled out is below m.

## Constructive check

The code below checks exact orders and ranks of the centered-star witnesses. All their retained reads agree by construction: the difference along arm p is an integer multiple of pR_(m/p)−R_m, where R is the regular cycle representation. This is local spectral reconstruction, not a global Artin statement.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
const ds=m=>Array.from({length:m},(_,i)=>i+1).filter(d=>m%d===0);
const phi=m=>Array.from({length:m},(_,i)=>i).filter(i=>gcd(i,m)===1).length;
function bank(m,J){
 const D=ds(m),L=[D.map(()=>0),...J.map(p=>D.map(e=>(p===2?1:-1)*(p*Number((m/p)%e===0)-1)))];
 const E=D.map((e,i)=>Math.max(...L.map(a=>a[i])));
 for(const p of J)if(p>2){let x=p;while(m%(x*p)===0)x*=p;E[D.indexOf(x)]++;}
 return L.map(q=>{const r=E.map((x,i)=>x-q[i]),N=r.reduce((s,n,i)=>s+n*phi(D[i]),0),ord=D.reduce((o,d,i)=>r[i]?lcm(o,d):o,1);if(ord!==m)throw Error("order");return N;});
}
for(const [m,J,k] of [[6,[2,3],7],[30,[2,3],27],[210,[2,3,5],209],[2310,[2,3,5,7],2311]]){
 const z=bank(m,J);if(z.length!==J.length+1||z.some(r=>r!==k))throw Error([m,J,k,z]);
}

```
