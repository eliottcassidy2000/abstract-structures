# Exact width-16 gap price for strict zero-mixed tapes

At width 16, in the strict full-single-rank zero-mixed signed-difference model with exactly 15 negative comparisons, the minimum largest full gap is **130,298**. The unconstrained minimizer is unique. Requiring that the 17 cumulative endpoints omit a class modulo 3 raises it to **130,752**. Requiring an admissible 17-point constellation (omission of a class for every prime) raises it to **130,770**. These are exact integer model optima, not occurrences on consecutive primes and not a bound for general prime tapes. The recently [closed frozen nonic onset](https://github.com/eliottcassidy2000/math/blob/be348a57eb43b5e26ac2ff9fc7783aa925ab4f72/research/gilbreath-four-hole-nonic-exact-onset-4194304.md) is a separate question.

## Partition into 512 sign charts

Use the [sharp sign classification](https://github.com/eliottcassidy2000/math/blob/6afdd3ebde70bd5fde1a9b2f3dc9e59223da0641a/research/gilbreath-zero-mixed-rank-exact-sign-cost.md). In backward odd rows n≤11, choose either alternating orientation on each contiguous visible run `(i&n)==i`, dividing by the propagated incoming signed unit to obtain the actual gate sign. All other gates are positive at equality. The total is nine independent binary choices. Strictness means the absolute gaps and differences at all sites are positive integers. The first comparison row is positive, so the last source value is the largest half-gap.

Fix one chart. Let A be the row forms obtained by using the prescribed signed differences, including the source row. All entries of Ax must be ≥1. A row vector y≥0 satisfying Aᵀy≤c gives c·x≥Σy because x≥0; the equivalent coordinates keeping the first value in each row are also nonnegative. In those coordinates integrate the signed row below to recover the rest of the row. The [standalone replay](https://github.com/eliottcassidy2000/abstract-structures/blob/0d684b399620b2f0ea8098cc1138b4e2d84f17d4/concepts/guarded-computation/gilbreath-width-16-exact-minimum-gap-replay.js) checks all 512 dual certificates over the integers after clearing denominators. Floating-point search suggested certificates but is not used to verify them. This sharpens the [two-bridge inequality](https://github.com/eliottcassidy2000/math/blob/823fbceb74466e2574d4f66959c36460e63e1e27/research/gilbreath-minimum-sign-two-bridge-exponential-fence.md) at this width, not asymptotically.

The only chart at the smallest bound has 16 positive dual entries; the corresponding 16-by-16 matrix B has an integer inverse and the dual has no residual. Equality forces Bx=1, giving the unique half-gap tape
`1,2,4,9,18,51,166,382,794,1660,3544,7530,13896,24112,40841,65149`.
It has positive differences throughout in absolute value and apex 1. Its endpoints hit every class mod 3 and mod 5.

## Exact arithmetic guard

In that chart put h=Bx−1. Then h≥0 is integral, x=B⁻¹(1+h), and the excess largest half-gap is exactly y·h. All other charts have dual bound greater than 65,385 (the nearest certified bound is 65,495+4/7). To test mod 3 alone, retain coordinates whose price is ≤227 and enumerate their residues mod 3: taking the least nonnegative residue can only lower the cost and preserves the obstruction. The unique low-cost residue pattern that omits a mod-3 class costs 227 and evaluates to a strict tape.

For the full wheel use cost ≤236 and residues mod 15. Among 253,367 residue vectors, eight omit a mod-3 class and just one also omits a mod-5 class. Its cost is 236. Substitution verifies all strict inequalities and gives the half-gap tape
`12,14,19,29,45,87,213,442,869,1752,3655,7662,14051,24292,41048,65385`.
It passes every prime through 17. Larger primes cannot be covered by 17 endpoints. Thus mod 3 and 5 give the full lower bound and the same witness passes all the remaining primes. This is a residue screen, not a prime-tuple or consecutiveness theorem.

Append this optional wheel check to the standalone replay:
```js
const costs=pack[291][2].filter((_,i)=>i%2===1), slots=costs.flatMap((a,i)=>a<=236?[i]:[]);
const y=Array(16).fill(1);let count=0,mod3=0,mod35=0,best=237,witness;
function pass(x,p){let a=0,S=1;for(const v of x){a=((a+2*v)%p+p)%p;S|=1<<a;}return S!==((1<<p)-1);}
function search(d,b){
 if(d===slots.length){
  const x=inverse.map(r=>r.reduce((s,v,j)=>s+v*y[j],0));++count;
  if(pass(x,3)){++mod3;if(pass(x,5)){++mod35;if(b<best){best=b;witness=x;}}}return;
 }const j=slots[d];
 for(let v=0;v<15&&b+v*costs[j]<=236;v++){y[j]=1+v;search(d+1,b+v*costs[j]);}y[j]=1;
}
search(0,0);
need(count===253367&&mod3===8&&mod35===1&&best===236,"wheel ledger");
need([2,3,5,7,11,13,17].every(p=>pass(witness,p))&&witness[15]===65385,"wheel witness");
let i=0;gen(16,s=>{if(i++===291)need(rows(16,s).every(r=>r.reduce((v,a,j)=>v+a*witness[j],0)>=1),"strict wheel tape");});
```

## Archive transfers

- [Three factorial peaks](https://github.com/eliottcassidy2000/math/blob/418ab63a996814a6aac0e5e1e6027aa1dd6d5d96/research/heraclitus_pi_factorial_mrb_poisson_tail_and_level_five_20261215.md): the ratio cuts the candidate interval before a different mode test. Here the dual rules out the other chambers before the wheel is applied.
- [Macroscopic mediant replay](https://github.com/eliottcassidy2000/math/blob/c979a899f89d968fdac6c26244367fb46e31f6e4/05-knowledge/results/hamilton_macroscopic_depth_one_twelfth_20261210/mediant_replay.js): a unimodular coordinate change preserves exactly which integer points are available. The inverse of B plays that role here.
- [Periodic Collatz feedback price](https://github.com/eliottcassidy2000/math/blob/0018027344be54495adb86f6d08b3741d574384b/05-knowledge/results/procgen_mykk_20260926_expanding_cycle_feedback.md): pay to exclude the exact forbidden family, not a larger surrogate family. The cheap residue test is applied only to the one remaining sign chart.
