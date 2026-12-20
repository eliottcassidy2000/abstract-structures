# Where live plateau bits arrive, not just how many

[Gauss's fixed-occupancy crossover](https://github.com/eliottcassidy2000/math/blob/d7db99e86f2fd220c42ad71307e324aa730c8162/research/gauss-gilbreath-dyadic-two-counter-gaussian-crossover.md) determines the final count for uniformly chosen left marks on an m-cube. [Serial Gilbreath renewal](gilbreath-whole-row-reset-serial-renewal.md) needs a different coordinate: the time when a specified number of facing bits have arrived. This note gives a quantitative bound and the ordered arrival law in the same random plateau model. It does not assume that consecutive primes follow that model.

## Fixed occupancy variance

Write N=2^m. Select K distinct addresses uniformly, and let Y be the XOR of their downsets. For any deterministic subset I of the right sites set F_I = (# live Y sites in I)/N. Then

    Var(F_I) <= 2 min(K,N-K) (5/8)^m.

Indeed the normalized Hamming weight of the downset of a is w(a)=2^(|a|-m). Exchanging marks a and b changes F_I by at most w(a)+w(b). Reveal the ordered sample without replacement. Conditional on any revealed prefix, couple completions after two possible next marks a,b by transposing a and b on the remaining pool. The two resulting subsets are equal if the later sample contains the other mark; otherwise they differ by one exchange. Thus the difference of the two conditional means is bounded by w(a)+w(b). The conditional variance of the next Doob increment is half the mean squared difference of these conditional means for two independent choices of the next mark given the prefix. Bound it by twice the mean of w² in the remaining pool. Unconditionally this mean is the full uniform mean, which is (5/8)^m by the binomial theorem. Sum the orthogonal increments. The same argument with the unselected marks applies because the XOR of every downset is fixed, and therefore changing an unselected mark has the same bounded influence.

For numeric-order prefixes, Hoeffding-style independence is unnecessary. Chebyshev and a grid at spacing at most eta/4 (both the empirical prefix count and the mean count gain at most one per site) give

    P(sup_x |F_[0,xN) - E F_[0,xN)| > eta) <= C K (5/8)^m / eta^3

for 0<eta<1; if the target grid is finer than one site, use every site, still O(1/eta) grid points. This is an ensemble bound, not a claim about independent output bits.

## Location law for the right counter

Let log₂ K = m/2 + (β/2)√m + o(√m). On a dyadic block with ell fixed leading bits, h of them one, the remaining right address weight is h+Binomial(m−ell,1/2). Gauss's character bound still makes right parity asymptotically fair below the same Hamming-weight cutoff; above it the first-moment estimate still gives probability o(1). For ell=O(√m) this yields, uniformly over the dyadic blocks, expected density

    Φ(β + (ell−2h)/√m)/2 + o(1).

To see uniformity, use the transition strip of width m^(1/4), whose binomial mass is O(m^(-1/4)) uniformly in h, and the central limit theorem for the remaining bits. Sites with weight below m/4 have exponentially small mass uniformly in these blocks, so the range of Gauss's character bound suffices. Apply the variance inequality to each block, multiply the variance by 4^ell to normalize by its own size, and sum over the 2^ell blocks. The error bound has size O(8^ell K(5/8)^m), which decays exponentially for ell=O(√m) in this occupancy window. Thus the same formula holds for actual block densities in probability, uniformly over all such blocks at the chosen level.

In particular normalized prefix counters converge uniformly in probability to x ↦ x Φ(β)/2, by summing finitely many fixed dyadic blocks and letting the mesh shrink. For any fixed 0<q<Φ(β)/2, the location of the ceil(qN)-th live bit divided by N tends to 2q/Φ(β). At square-root occupancy, spending qN hits takes about 4qN sites; a half-density assumption would underprice that prefix by a factor of two.

## Deterministic counterpart when the facing form is quadratic

[Lagrange's rank-and-sign test](https://github.com/eliottcassidy2000/math/blob/05273ea2bfa65cadda89cf3518081f0214d27f6f/research/lagrange-gilbreath-dyadic-plateau-quadratic-rank-screen.md) gives the total counter of a known quadratic Boolean form. An aligned dyadic prefix block freezes the high address bits and leaves another quadratic form, so the same elimination counts each block exactly. To find the q-th live address, split on the highest remaining bit, count the zero child, and either recurse there or subtract its count and recurse in the one child. At most m rank-and-sign evaluations suffice, and no full plateau enumeration is needed. The missing arithmetic step is showing that a useful facing block actually meets the quadratic-support requirement, or has enough marked live bits by an independent certificate.

## Small exact replay of the variance bound

```js
let cases=0,worst=0;
function sub(m,k,start,mask,fn){if(!k)return fn(mask);for(let a=start;a<=2**m-k;a++)sub(m,k-1,a+1,mask|(1<<a),fn);}
for(let m=1;m<=4;m++){const N=2**m;for(let K=0;K<=N;K++){let e=Array(N+1).fill(0),v=Array(N+1).fill(0),n=0;
sub(m,K,0,0,M=>{let b=Uint8Array.from({length:N},(_,i)=>(M>>>i)&1);for(let j=1;j<N;j*=2)for(let i=0;i<N;i++)if(!(i&j))b[i]^=b[i|j];
let s=0;n++;for(let i=1;i<=N;i++){s+=b[i-1]/N;e[i]+=s;v[i]+=s*s;}});
for(let i=0;i<=N;i++){const z=v[i]/n-(e[i]/n)**2, bound=2*Math.min(K,N-K)*(5/8)**m;if(z>bound+1e-12)throw Error([m,K,i,z,bound]);if(bound)worst=Math.max(worst,z/bound);cases++;}
}}
if(cases!==404)throw Error(cases);
```

## Older sources

- [March 24-cell tournament analogy](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/04-computation/sixth_platonic_s20bi.py): compare a whole symmetric object with a marked view; its speculative blue-line identification is not a theorem, and a symmetric final weight does not identify where a live bit occurs.
- [Graceful square palettes](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/research/graceful-square-palette-one-exchange-infinite-family.md): a single marked exchange repairs a missing family; here one exchange has an exact influence bound determined by the two downset sizes.
- [Seven-vertex forbidden-count census](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/04-computation/forbidden_deep_89.py): interior gaps and sparse tails are different diagnostics; knowing the mean total does not distinguish a late counter from an early one.

## Deterministic counterpart: rank and sign price every quadratic prefix

When a known binary plateau has a quadratic facing register, the exact least live count in any numeric prefix depends only on dimension, polar rank and weight sign. Split on the highest bit: the two sections have the same polar form, and a one-bit extension either matches their radical characters or makes them distinct. Only one half is partially read, so its minimizer can be extended to every compatible other-half type. This gives the exact minimum by recursion without a sampling model. [Proof and exhaustive small-cube checks](https://github.com/eliottcassidy2000/math/blob/ae36d2b1074a436a6f254e41e7cd31f069c2efcc/research/littlewood-gilbreath-quadratic-plateau-exact-prefix-minima.md). For known shared parity assignments one can additionally retain joint restrictions; this rank/sign envelope needs no assumption that all of its extremizers are allowed by the prime tape.
