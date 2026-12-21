# Exact signed one-erasure capacity at every odd read length

This completes the odd-length capacity problem in [the anticode roof](odd-slab-signed-one-erasure-anticode-roof.md), with the physical pools from [the odd-slab even-pool construction](https://github.com/eliottcassidy2000/math/blob/e2a43c6cd3aab6973162664623bdae67fdb2be05/research/riemann-odd-slab-even-pool-physical-read-budgets.md). The unknown sign is calibration, not geometric reversal. The missing addresses play the role of the deletions in the [scattered-read repair atlas](https://github.com/eliottcassidy2000/math/blob/12605ae97fc47ff1d7dac4500bb9c981d987e859/05-knowledge/results/scattered_reads_exact_repair_atlas_20261208/ATLAS.md), but here XOR is the exact feasibility condition.

Let q=2r+1, r≥3. Define M=2^(2r−1)−C(2r,r)/2. With one announced erasure and unknown global sign, the largest number of names n≡2 (mod 4) that q fixed physical reads can identify is:

| Number of ones in the binary expansion of r | Largest n |
|---|---:|
| One | M−3 |
| Two | M |
| At least three | M−6 |

For example nine reads work for 90 names and no larger admissible slab, rather than the Boolean ceiling 93. Fifteen reads work for 6,470 rather than the unrestricted ceiling 6,476. This is a roof (largest admissible size), not a claim about every smaller size.

## Reduction and stability

With q odd, choose the even word in each complementary pair, and delete its last parity bit. The projected set P⊆F₂^(2r) must have diameter at most 2r−2: distance t downstairs lifts to t+(t mod 2), required between 2 and q−2. The all-even-pool constraint is XOR(P)=0. Reorienting any chosen name toggles all q coordinates and therefore cannot cancel a nonzero even-parity XOR. Conversely the even lift of a zero-XOR projected set has even columns; whenever columns are nonconstant, it provides physical pools.

[Kleitman's theorem and Frankl's stability bound](https://arxiv.org/html/2411.08325v2#S1.SS3), specifically Theorems 1.7 and 1.8, say |P|≤M, and every anticode of size >M−r+1 lies in a translate of the radius-(r−1) ball B. Indeed the deficit in Frankl's bound is C(r,r−1)−1=r−1. The [original stability result](https://doi.org/10.1017/S0963548316000456) applies here at dimension 2r and diameter 2r−2. For an even-size P, translation does not change its XOR.

## The deleted addresses

By Pascal parity the XOR of B is all zero except when r is a power of two, when it is the all-ones word. Each column has parity C(2r−2,r−2) mod 2, odd iff (r−2) AND r=0 by Lucas. This occurs exactly at powers of two (odd r≥3 fails on the last bit; for r=2u the test reduces to (u−1) AND u=0).

The central binomial coefficient has 2-adic valuation popcount(r), by Legendre's formula. Thus M≡2 mod 4 when popcount(r)=2 and M≡0 mod 4 when popcount(r)≥3. At powers r≥4 we have M≡1 mod 4: C(2r,r)≡6 mod 8 by induction from r=2, since removing the even factors gives multiplier (2r−1)!!/((r−1)!!)^2≡1 mod 8 for r divisible by four (every four consecutive odd residues modulo eight multiply to 1, and the square of any odd denominator is 1).

* **Power of two.** The first admissible size below the Boolean ceiling is M−3. Delete the three indicator words of disjoint coordinate blocks of sizes r−1,r−1,2. Their XOR is all ones, exactly the ball's defect.
* **Two one-bits.** The ball itself is an admissible size with zero XOR.
* **At least three one-bits.** The first admissible size M−2 is impossible. Here r≥7, so stability forces this nearly optimal family into a translate of B. Translate back; removing two distinct words from a zero-XOR ball cannot leave XOR zero. At the next size M−6, delete the six two-element edge sets of a hexagon on six coordinates. Every coordinate occurs evenly, so the deleted XOR is zero. This is the exact repair rather than a bound obtained by rounding the Boolean roof.

All constructions retain zero and all singletons. In the lifted words, these witnesses make every column nonconstant and the q named columns distinct even up to complementation. Each even support is therefore realized by a distinct physical edge on the corresponding odd slab. The erasure tolerance is purely a statement about named reads, not about primality or prime gaps.

~~~js
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const C=(n,k)=>k<0||k>n?0:k?C(n-1,k-1)+C(n-1,k):1;
for(let r=3;r<=8;r++){
 const d=2*r,q=d+1,M=2**(d-1)-C(d,r)/2, pow=(r&(r-1))===0;
 const cycle=Array.from({length:6},(_,i)=>(1<<i)|(1<<((i+1)%6)));
 const six=pc(r)>=3;
 const cuts=pow?[2**(r-1)-1,(2**(r-1)-1)*2**(r-1),3*2**(2*r-2)]:six?cycle:[];
 let N=0,xor=0;const cols=Array(q).fill(0);
 for(let x=0;x<2**d;x++)if(pc(x)<=r-1&&!cuts.includes(x)){
   const y=x+2**d*(pc(x)%2);N++;xor^=y;
   for(let i=0;i<q;i++)cols[i]+=y>>i&1;
 }
 if(N!==M-(pow?3:six?6:0)||N%4!==2||xor||cols.some(w=>w<=0||w>=N||w%2))throw Error("roof "+r);
}
~~~
