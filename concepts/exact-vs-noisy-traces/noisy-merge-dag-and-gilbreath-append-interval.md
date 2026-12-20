# A noisy two-parent merge and an exact Gilbreath append test

## Independent gate noise does not restore the tournament/tree fork substitution

[Euler's theorem](https://github.com/eliottcassidy2000/math/blob/073efc6cec095ddd6f9076d6489229dadce98312/research/euler-broadcast-three-read-no-feedback.md) is about independent binary symmetric channels on a tree. [Weil's matched marginals](https://github.com/eliottcassidy2000/math/blob/98b2aeffdcafc131fe878711bbdc7446e9895622/research/weil-three-read-feedback-hidden-from-star-marginals.md) and [Shannon's sharp parity switch](https://github.com/eliottcassidy2000/math/blob/a1b269ebabd1f57f8b6da0552c20f5302a480c48/research/shannon-broadcast-sharp-three-read-gap-beyond-trees.md) motivate a directed network with independent local noise. This is a nonlinear gate witness, complementary to [Littlewood's linear Rule 90 witness](https://github.com/eliottcassidy2000/math/blob/1f984d057643717943e0886d8ef911e8886666bc/research/littlewood-rule90-three-read-overlap-feedback.md).

Use fair R. Generate X and Y independently given R, each with conditional mean R/8. At the two-parent gate, generate G of mean 3XY/4. Generate Z,W independently given R,G, with means R(1/8+(3/16)(G-3/256)) and R(1/8-(3/16)(G-3/256)). Every node uses a fresh independent coin. All conditional outcome probabilities are strictly positive. The joint model is invariant under flipping R,X,Y,Z,W and keeping G fixed. Since E[G|R]=3/256, each named read has root correlation exactly 1/8. This is not a model with the same complete set of pair marginals as an independent star.

Read X,Y, then Z on agreement or W on disagreement, and make the Bayes decision using the complete observed transcript. The policy scores 331767/524288. The four fixed triples (omit X,Y,Z,W respectively) score 319084497/536870912, the same again, 658935/1048576, and 299511/524288. The gap over every fixed triple is therefore 4599/1048576; an optimal adaptive policy could do at least this well. These values sum the larger root-labeled weight in each transcript bin. The supplied BigInt replay enumerates every assignment; it does not simulate. The gain needs the named parity selector despite independent local coins and equal stand-alone strengths.

```js
const D=4096n, S=[-1n,1n], rows=[];
for(const r of S) for(const x of S) for(const y of S) for(const g of S)
for(const z of S) for(const w of S) {
  const a=512n+768n*g-9n, b=512n-768n*g+9n;
  const m=(D+512n*r*x)*(D+512n*r*y)*(D+3072n*x*y*g)*(D+a*r*z)*(D+b*r*w);
  rows.push([r,[x,y,z,w],m]);
}
function score(read){
  const bins=new Map();
  for(const [r,v,m] of rows) {
    const k=read(v).join(',');
    if(!bins.has(k)) bins.set(k,[0n,0n]);
    bins.get(k)[r===1n?1:0]+=m;
  }
  return [...bins.values()].reduce((s,[a,b])=>s+(a>b?a:b),0n);
}
const fixed=[0,1,2,3].map(i=>score(v=>v.filter((_,j)=>i!==j)));
const adaptive=score(([x,y,z,w])=>[x,y,x===y?z:w]);
const total=2n*(2n*D)**5n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=m=>{const q=gcd(m,total);return (m/q)+'/'+(total/q)};
return [fixed.map(frac),frac(adaptive),frac(adaptive-fixed.reduce((a,b)=>a>b?a:b))];
```

## Prime-prefix append: envelope and holes are different tests

For an increasing list beginning with 2 and then odd integers, take its half-gap row (excluding the gap out of 2) and build successive absolute-difference rows. Let c=(c_0,...,c_{r-1}) be these rows' rightmost cells, from top to bottom. Appending an odd number adds a positive half-gap z. The new bottom off-wall half-value is C(z)=F_{c_{r-1}}...F_{c_0}(z), with F_a(y)=|y-a|. If the preceding wall value is 1, the new wall is |1-2C(z)|. Thus eligible z are the positive integers whose image is 0 or 1.

Set S=sum(c_i). For z>=S each fold just subtracts, so the greatest eligible z is exactly S+1. More strongly, **every integer z in [0,S+1] is eligible in the fold test** iff each c_j <= 1+sum_{i>j} c_i. The test includes z=0 solely to describe the algebraic interval; an actual append is positive. For sufficiency, pull [0,1] backwards: if a clipped interval is [0,B] and c_j<=B, its preimage under F_{c_j} on the nonnegative line is [0,B+c_j]. For necessity use the deepest violation j. Its later suffix accepts exactly [0,1+sum_{i>j} c_i] on the nonnegative line; set z=sum_{i<j} c_i, so the earlier folds give 0 and F_{c_j}(0)=c_j exceeds that suffix's bound. A failure with zero earlier sum might exclude only the unphysical zero, so do not mistake this iff for an iff on positive appends alone.

A sieve replay through 160000 checked the full-interval inequalities at all 14681 genuine consecutive-prime appends starting with an append to (2,3); none failed. This is finite evidence only. The all-prime but nonconsecutive prefix (2,3,5,7,11,19,29) has wall 1 throughout and c=(5,1,1,0,0). Here the next eligible half-gaps are exactly 2 through 8, so appending 31 gives wall 3 despite a small gap, a prime append and a successful prefix. This separates prime adjacency from mere primality and the upper gap fence. Even a proof of the full-interval property on genuine prefixes would still need the actual next-prime half-gap bound z<=S+1. This is not a proof of Gilbreath.

### Archive transfers

- [Triangular tower Pell alignment](https://github.com/eliottcassidy2000/math/blob/20094eb01acb95dc9230c5169dcb72a99d7b9a6b/07-reflections/two-triangular-towers-the-unique-shared-block-and-the-pell-bridge-s712.md): the note uses an endpoint plus length to decide literal block equality. Here the endpoint S+1 likewise needs a second register, namely all suffix budgets, to certify a full interval.
- [Camion/Busch odd-cycle conflicts](https://github.com/eliottcassidy2000/math/blob/af093952a4685dd06362b8536a220ceb92c7cc20/05-knowledge/results/camion_busch_gaps_polyhedra_collatz_20261002.md): counting cycles misses disjoint pairs at size seven. In the merge experiment individual strength likewise misses the named pair selecting the continuation.
- [Lucas versus Fibonacci summand edges](https://github.com/eliottcassidy2000/math/blob/e992a76d60dac6308eecc55ff4983922f50751b4/07-reflections/lucas-summand-graph-zeckendorf-geometry.md): equal endpoint values can have different named incoming edges. In the fold test, keeping only the last endpoint S erases the first deficient suffix; pull back in the actual order instead.
