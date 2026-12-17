# Overlapping Pascal stencils: an actual-prime logarithmic bound for exact two-gap hot runs

This removes the mark-isolation hypothesis in the [isolated Pascal cap](https://github.com/eliottcassidy2000/math/blob/a94474c84204e807a0088d885ecd8cb0cccab72e/research/littlewood-gilbreath-isolated-gap-pascal-run-cap.md) at the cost of requiring a common gap level on each of two bands for the prime transfer. Let d≥1, and let P be the least power of two strictly exceeding d.

## Overlap is a binary periodicity certificate

For half-gaps exactly in {B,B+H}, H>0, write each half-gap B+H x_i with x_i∈{0,1}. For every positive fold depth, the absolute-difference array is H times the corresponding binary XOR array. Therefore a run of r consecutive maximal depth-d entries is the exact condition (1+E)^d x=1 there (E shifts forward). No disjointness of the Pascal triangles is assumed.

Over F₂, (1+E)^P=1+E^P. Applying (1+E)^(P-d) kills the constant output, so x_i=x_(i+P) whenever both positions lie in the supporting input block of length r+d. This identity also handles the exact finite boundary: it uses outputs i through i+P-d, all of which are inside the run. If the supporting block has fewer than P entries there is no period to certify. If it has at least P entries, its first P positions determine the complete block. For r≥P the circular P-word itself satisfies (1+E)^d x=1 at every phase.

The threshold and binary-period part also work with half-gaps B+H x_i+η_i, 0≤η_i≤U, H>2^d U: the depth-d error is at most 2^(d−1)U. An entry above that error threshold is exactly a binary one. **The prime transfer below is for zero noise**; the binary period then fixes the whole gap, not merely its band.

## Exact number of large gaps needed per sustained period

On a circular P-word the solutions of (1+E)^d x=1 are precisely the functions
```
x_i = Σ_(j=0)^d c_j binom(i,j) mod 2,  c_d=1.
```
Indeed the binomial coordinate functions are a triangular basis on i=0,...,P−1, their differences lower the index, and they are P-periodic for j<P by Lucas. View each as the Boolean monomial indexed by the bits of j.

The minimum number of high gaps in a sustained P-period is P/2^popcount(d). More precisely the number of labelled minimizing words is
```
2^ Σ_(j: bit_j(d)=1) 2^(j−popcount(d mod 2^j)).
```
For the induction use the highest address bit. If its bit in d is zero, the two halves are equal. If it is one, write the polynomial as f_0+x_top f_1 with f_1 having the prescribed lower leading index while f_0 is arbitrary. Each pair above a one of f_1 contributes precisely one high gap, and each pair above a zero contributes either zero or two. Thus the minimum requires f_1 minimal and f_0 zero off its support; each high pair supplies one binary choice. The base d=0 is the constant one. This counts genuine overlapping configurations, whereas for separated marks a hole in one stencil blocks a hot run.

## Consecutive-prime bound

Suppose the entire support consists of consecutive-prime half-gaps in [X,2X]. Put L=r+d and m=floor(L/P)+1. The boundaries of the complete P-gap blocks give m consecutive terms of a prime arithmetic progression of common step S (a fixed sum of P actual gaps). Every prime ℓ≤m divides S: otherwise one of the first ℓ boundary primes is divisible by ℓ, and cannot equal it as the boundaries lie above ℓ for large X (there are at most X/2+1 odd primes in the containing interval, and P≥2). Thus θ(m)≤log S. The [Baker–Harman–Pintz gap theorem](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/BakerHarmanPintz.pdf#page=1) gives S=O_d(X^0.525). The prime number theorem now implies
```
r ≤ (21/40 + o(1)) P log X      for fixed d.
```
Any stronger uniform gap bound G(X) gives m≤(1+o(1))log(P G(X)) when m tends to infinity. In particular a Cramér-scale gap bound gives r≤(2+o(1))P log log X. This is unconditional logarithmic order for the exact two-gap maximal-output class. It is not a bound on arbitrary prime gaps, constant-residue stretches, noisy-band support, or the Gilbreath apex.

## Three distinct archived moves
- [Expiration-word Bockstein sidecar](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2337-expiration-word-residue-invisibility-and-first-bockstein-sidecar.md): the residue observer can forget a marked address. For the noisy two-band model the binary observer keeps the output period but forgets the physical gap errors, so the AP argument stops there.
- [Additive-seam equality masks](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/additive-seam-sharp-cross-equality-and-64-optimal-masks.md): equality classification needs the exact mask, not just its minimum weight. Here the paired-bit recursion counts every minimum-overlap mask.
- [Runner band-route boundary](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/band_route_boundary_macmini_20260703.py): scale a full arithmetic progression separately from individual near-equal entries. A full period supplies the actual arithmetic progression of prime boundaries; band membership does not.

Replay of all circular words for d=0,...,15:
```js
const wt=x=>x.toString(2).replaceAll("0","").length;
for(let d=0;d<16;d++){
 const P=2**Math.ceil(Math.log2(d+1));
 let best=P+1, ways=0;
 for(let x=0;x<2**P;x++){
  let y=x;
  for(let i=0;i<d;i++)y^=((y>>1)|((y&1)<<(P-1)));
  if(y!==2**P-1)continue;
  const w=wt(x);
  if(w<best){best=w;ways=0;}
  if(w===best)ways++;
 }
 let exponent=0;
 for(let j=0;2**j<=d;j++)if((d>>j)&1)exponent+=2**(j-wt(d%(2**j)));
 if(best!==P/2**wt(d)||ways!==2**exponent)throw Error([d,best,ways]);
}
```
