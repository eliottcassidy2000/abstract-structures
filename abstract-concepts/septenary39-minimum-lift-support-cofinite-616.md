# A 616-row subpool of the minimum Fano lifts admits all large scales

The [minimum-lift census](https://github.com/eliottcassidy2000/math/blob/ca343eb82eeaab48f143e43f200b8b5e88fbf623/research/littlewood-septenary39-outside-all-minimum-invariant-lifts.md) excludes width 39 in the union of twelve invariant lifts of 8D. The [cofiniteness result](https://github.com/eliottcassidy2000/math/blob/9a46cb18fd61f8d29a7668fefe4239618e93bd23/research/septenary39-unrestricted-scales-cofinite-positive-support.md) uses 980 rows from lifts at scales 8, 12 and 168. In fact a pool of **616 distinct permutations, all from minimum-scale lifts**, suffices for a nonnegative realization of dD at every sufficiently large integer d, allowing repetitions.

Taking every nonempty subset of the twelve lifts gives 469 different support unions. Among the 177 unions with at most 672 rows, five have binary rank 429: one with 616 rows, two with 658, and two with 672. At least three lifts are needed for full rank, and the smallest full-rank three-lift union has 672 rows. Thus 616 is minimal for this full-rank union test, not necessarily for cofinite realization by any method. The four lifts for the 616-row pool (orbit representative: multiplicity) are:

2143576:2, 1234567:1, 1237564:1, 1257634:1, 1256437:1, 1347562:1, 1367452:2
2143576:2, 1234567:1, 1237564:1, 1257634:1, 1256437:1, 1347256:1, 1367452:2
1234675:1, 1234567:1, 1237564:1, 1256437:1, 1367452:1
1432765:1, 1254637:1, 1237564:2, 1367452:4

## Why the pool suffices

The rational rank bound is 429 by the orthogonal inclusion blocks of dimensions 1,6,14,14. Matching it mod 2 means the restricted support lattice quotient has no 2-primary torsion. Since the pool contains 8D, it contains a signed integral scale-one lift z. The sum x of the four minimum lifts realizes 32D and is strictly positive on its whole support. For N at least 31 times the largest absolute coefficient of z, Nx+rz is nonnegative for r=0,...,31, giving scales 32N+r on the very same pool. Scale one remains open in general but is already excluded in this pool by the minimum-lift census.

## Archive tests

- [Apex tile in a Hamiltonian polygon](https://github.com/eliottcassidy2000/math/blob/2233802e83f284e28bedc19245310496cb8de313/05-knowledge/results/lrc_apex_tile_s529.out): the named closing edge can differ while the base path is fixed. Look for the specific orbit that closes the rank gap, not just a larger support.
- [Archimedean floor for block extractors](https://github.com/eliottcassidy2000/math/blob/498bf03eccd50978c52b53e5d4878c314a0000da/01-canon/theorems/THM-3009-archimedean-floor-for-balanced-block-extractors.md): passing parity does not meet coefficient budgets. Here the separate positivity argument is what converts signed support rank into high-scale nonnegative realizations.
- [Tangent-sweep fibre coordinates](https://github.com/eliottcassidy2000/math/blob/bbc8b997fbc62f315ab622c50701b765f0f4fd5b/01-canon/theorems/THM-4625-tangent-sweep-keller-maps-fibrewise-punctured-lines-hyperelliptic-fibres-and-symmetric-monodromy.md): different marked coordinate-pair fibers have different models. Likewise test the rank restricted to the actual carrier, not the ambient transport matrix.

## Replay

Use the pinned minimum-lift census replay through the construction of all, before the zero-outsider test. Then run:

```js

const orb=keys.map(k=>[...new Map(GA.map(g=>{let p=act([...k].map(Number),g);return [p.join(""),p];})).values()].map(p=>cells(p).reduce((b,k)=>b|1n<<BigInt(k),0n)));
const pool=out.solutions.map(x=>x.reduce((b,[i])=>b|1n<<BigInt(i),0n)),H=new Map;
for(let m=1;m<1<<pool.length;m++){let b=0n,k=0;for(let j=0;j<pool.length;j++)if(m>>j&1){k++;b|=pool[j];}if(!H.has(b)||H.get(b).k>k)H.set(b,{m,k});}
const out2=[];let examined=0;
for(const [b,{m,k}] of H){
 const I=keys.map((_,i)=>i).filter(i=>b>>BigInt(i)&1n);
 const n=I.reduce((s,i)=>s+orb[i].length,0);if(n>672)continue;
 examined++;
 const B=new Map;for(const i of I)for(let x of orb[i])while(x){const l=x&-x;if(!B.has(l)){B.set(l,x);break;}x^=B.get(l);}
 if(B.size===429){const subset=out.solutions.filter((_,i)=>m>>i&1).map(S=>S.map(([i,v])=>[keys[i],v]));out2.push({n,k,subset});}
}
if(H.size!==469||examined!==177||out2.map(x=>x.n).sort((a,b)=>a-b).join()!=='616,658,658,672,672')throw Error('pool census');
console.log(out2);
```
