# Higher sparse fault shells and erasure weights after merging odd-prime triangle reads

This extends the [physical projective bank](https://github.com/eliottcassidy2000/abstract-structures/blob/4b483010981b79a1367ab7935a6a0e182acb2fc1/abstract-concepts/witt-odd-prime-triangle-projective-bank-distance.md), its [second scalar shell](https://github.com/eliottcassidy2000/abstract-structures/blob/a573991039f84946098983f4006eac10fcd17c17/abstract-concepts/witt-odd-prime-projective-bank-second-shell.md), the [second physical erasure weight](https://github.com/eliottcassidy2000/absolute-shtuka/blob/55085757a7446f17d2f3f6428eb09f5965fd6f05/sources/split-witt-merged-odd-prime-triangle-second-erasure-weight.md), and the [ordered hierarchy](https://github.com/eliottcassidy2000/math/blob/1b2cfc8b236b1a9a0e53fb8dde612d133f719448/research/split-witt-odd-prime-triangle-generalized-weights-and-second-shell.md). A read is one proportionality class of nonzero rows of g(x)+g(y)−g(x+y), with g(0)=0 on V=F_p^r and odd p; N=|V|≥27. Set d=(3N−3)/2 for p≥5 and d=(3N−7)/2 for p=3, and put J=N−1 in characteristic 3 and J=0 otherwise.

## Results

Write A_s=s d−5 C(s,2) and B_s=s d−3 C(s,2), with 1≤s≤N/4.

* If 2A_s+J<N²/6, the smallest physical failure count of any scalar phase whose minimum support modulo linear gauge is at least s is **A_s**. Equality means exactly s equal nonzero changes on a set without a distinct additive triple and without a doubling pair (an antipodal pair at p=3).
* If 2B_s+J<N²/6, the **s-th generalized erasure weight is B_s**. Equality means the span of point deltas at s named positions without a distinct additive triple; in characteristic 3 also exclude antipodes. At p≥5 doubling is allowed in the erasure minimizer but not the scalar minimizer.

In the ternary rank-four bank N=81, the third thresholds are 339 (scalar) vs 345 (erase a three-dimensional phase space); the fourth thresholds are **442 vs 454**, versus 916 ordered erasures. The gap is 2 C(s,2) in every common valid range. These are support thresholds, not claims that no intermediate scalar weights occur. Whenever A_s>(s−1)d, the supports of size below s are strictly separated from the s-th threshold.

## Exact overlap calculation

Each nonzero address appears in d projective rows. A generic pair x,y shares three reads with coefficients on the two positions proportional to (+,+), (+,−), (−,+). These correspond to both positions as inputs, then each position in turn as the output. This includes antipodal pairs at p≥5. If y=2x at p≥5, one of those difference-type reads becomes the diagonal (2,−1). At p=3 the corresponding antipodal pair has just one physical common read, proportional to (+,+).

For two nonzero scalar amplitudes, the total saving from a generic pair relative to two single-address counts is at most 5, exactly 5 only for equal amplitudes (three shared reads, two cancel). The doubling pair at p≥5 saves at most 4, since the three cancellation ratios are distinct. A ternary antipodal pair saves at most 2. A report meeting all three active addresses cannot increase those pairwise savings: if the three contributions sum to zero then none of the pairs cancels, and pair savings 3 equal the true saving 3. Otherwise the true saving is 2, while the pair tally is at least 3. At common nonzero amplitude the contributions are c,c,−c; the pair tally is 5 and the true saving 2. Thus for equal amplitudes the exact weight at support size m is

    A_m + 3 T + B   (p≥5),
    A_m + 3 T + 4 B (p=3),

where T counts distinct three-point reports wholly on the support, and B counts doubling/antipodal pairs. For arbitrary scalar amplitudes the lower bound A_m follows row by row, with the equality stated above. In particular a true three-address overlap cannot be detected by a pair count alone.

For a vector-valued phase whose nonzero labels span F_p^s, let m be the number of labeled positions and j=m−s. At least s projective label classes occur. The only cancellations at a report with exactly two active positions occur for collinear labels. At most C(j+1,2) unordered pairs can be collinear, because the largest possible sum of intraclass pair counts puts all j surplus labels into one class. Each such pair can remove at most three reports. Inclusion–exclusion for the union, with all three-position *live* reports contributing a nonnegative correction, gives

    union ≥ m d−3 C(m,2)−3 C(j+1,2) = B_s+j(d−3m).

If m=s the labels are independent, so no cancellation can happen. The exact union is B_s+T at p≥5 or B_s+T+2B at p=3. At s=3, for instance, {x,2x,4x} at p≥11 has no distinct additive triple. It is an erasure minimizer in the proved range despite its two doubling relations.

## Common gauge and sharpness

A physical weight D corresponds to at most 2D+J failed ordered reports: all physical multiplicities are at most two, except the ternary antipodal classes whose additional total multiplicity is at most N−1. This remains true for the union of a subspace. If D is at or below the proposed threshold, the hypotheses give ordered failure fraction epsilon<1/6. Apply [majority repair](https://github.com/eliottcassidy2000/math/blob/1b2cfc8b236b1a9a0e53fb8dde612d133f719448/research/split-witt-odd-prime-triangle-generalized-weights-and-second-shell.md) directly to the scalar or vector-valued phase. Its common linear gauge leaves at most epsilon*N/(1−2epsilon)<N/4 active points. For a scalar, A_m is strictly increasing on this support range since A_(m+1)−A_m=d−5m>0. Therefore a minimum-support constraint of at least s forces A_s, with equality only at m=s. A vector phase has m≥s, since its active columns span the coefficient space; otherwise a nonzero linear combination of basis reports would vanish. The displayed union inequality is strict at j>0 because d−3m>0. Gauge uniqueness for the small representatives follows because a nonzero linear form occupies (1−1/p)N>N/2 positions.

For existence pick s positions in the inverse image of the strictly middle-third interval of representatives mod p under a nonzero linear functional. This interval has at least p/4 elements (including p=3), avoids zero and any sum of two elements returning to the interval, and at p=3 its inverse image is a single nonzero affine fiber, with no antipodal pair. Use common equal scalar values or independent basis labels, respectively.

## Archive transfers

- [Nine-cycle Pasch trade](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/gauss-nine-chart-pasch-trade-in-actual-tournament-cycles.md): equal pair counts do not identify a signed triple differential; here the exact missing correction is 3T for equal scalar amplitudes.
- [Weight-twelve cyclotomic Prym squeeze](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/01-canon/theorems/THM-4230-exact-weight-twelve-cyclotomic-prym-planar-jacobian-squeeze.md): a coarse degree can pass while attachment fails. The analogous local distinction here is a pair that minimizes erasure support but fails the scalar cancellation test.
- [Berggren/Price forest addresses](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/TRIPLES_AND_FORESTS.md): a frame tag is necessary for a named decoding; likewise the vector majority gauge is built jointly before counting labeled independent changes. These are analogies, not cross-prime descent.

## Replay: all common-amplitude supports through four and all amplitude ratios at two
```js
function fields(p,r){
 const N=p**r, add=(a,b)=>{let z=0,s=1;for(let k=0;k<r;k++){
  z+=((a%p+b%p)%p)*s;a=Math.floor(a/p);b=Math.floor(b/p);s*=p;}return z;};
 const mod=x=>(x%p+p)%p, rows=new Map();
 for(let x=1;x<N;x++)for(let y=x;y<N;y++){
  const z=add(x,y), v=new Map();
  for(const [i,c] of [[x,1],[y,1],[z,-1]])if(i)v.set(i,mod((v.get(i)||0)+c));
  const s=[...v].filter(([,a])=>a).sort((a,b)=>a[0]-b[0]);
  if(!s.length)continue;
  let u=1;while(mod(s[0][1]*u)!==1)u++;
  const k=s.map(([i,c])=>[i,mod(c*u)]);rows.set(k.join(";"),k);
 }
 const bank=[...rows.values()],d=(3*N-(p===3?7:3))/2;
 const w=f=>{let n=0;for(const R of bank){let s=0;for(const [i,a] of R)s+=a*f[i];n+=(s%p!==0);}return n;};
 const spec=(x,y)=>p===3?add(x,y)===0:add(x,x)===y||add(y,y)===x;
 const f=new Uint16Array(N), S=[];
 let checks=0, eq=0;
 function go(j,h){
  if(S.length===h){
   let T=0,B=0;
   for(let i=0;i<h;i++)for(let j=i+1;j<h;j++){
    T+=+S.includes(add(S[i],S[j]));B+=+spec(S[i],S[j]);
   }
   const g=h*d-5*h*(h-1)/2;
   if(w(f)!==g+3*T+(p===3?4:1)*B)throw Error("equal amplitudes");
   checks++;eq+=+(T+B===0);return;
  }
  for(let x=j;x<=N-(h-S.length);x++){f[x]=1;S.push(x);go(x+1,h);S.pop();f[x]=0;}
 }
 for(let h=1;h<=4;h++)go(1,h);
 for(let i=1;i<N;i++)for(let j=i+1;j<N;j++)for(let a=1;a<p;a++){
  f[i]=1;f[j]=a;const z=w(f),d2=2*d-5;
  if(z<d2||((z===d2)!==(!spec(i,j)&&a===1)))throw Error("pair");
  checks++;f[i]=f[j]=0;
 }
 return {p,r,checks,eq};
}
console.log([[3,2],[3,3],[5,2],[7,1],[11,1],[37,1]].map(a=>fields(...a)));
```
