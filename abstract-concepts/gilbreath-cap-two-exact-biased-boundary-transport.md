# Biased cap-two marks: exact boundary distance and phase-dependent edge

This extends [the fair-mark boundary distance](https://github.com/eliottcassidy2000/abstract-structures/blob/cd02754304cf39af93d0a60893f0e404e4dde69f/abstract-concepts/gilbreath-cap-two-fair-entrance-sharp-boundary-distance.md) and the [biased bulk Pascal transform](https://github.com/eliottcassidy2000/math/blob/5815427bd82965446bc3b798658ea68c6ec7bb4d/research/gilbreath-cap-two-biased-hot-clusters-2adic-window.md). The parity entrance is iid fair, but its independent hot coin at site j can now have any probability u_j conditional on even parity. The boundary is any deterministic binary clock. None of this assumes a random model for the prime tape.

Let ℓ be the last boundary pulse up to time t, or 0 if none, capped at width n. Between clocks with ℓ≤ℓ′ the total variation distance of the **full integer word**, or of just the hot-address set, is
```
Σ_{j=ℓ}^{ℓ′−1} 2^(-j-1) u_j Π_{i=ℓ}^{j−1}(1−u_i).
```
For a constant u this is 2^(−ℓ)u/(1+u) times [1−((1−u)/2)^(ℓ′−ℓ)]. The order is not claimed coordinatewise for biased output marks: the common latent coordinates are *before the Pascal transform*. In fact the proof below also works for any fixed correlated random hot tape independent of the fair entrance parity, by replacing the product by the probability the first selected hot input in [ℓ,ℓ′) is j.

## Deterministic block transport including the leading run

For each final maximal parity-zero run [a,z), if a>0 the eligible positions are [a+t,z) and the hot vector there is L^t applied to the entrance hot bits on those positions, with L the prefix-XOR matrix. This is the cited bulk transport. If a=0 the eligible positions instead form [ℓ,z), and the same formula holds there, with the same t sweeps. Here is the needed edge check. If ℓ=0 the left boundary is permanently cold. Otherwise assume z>ℓ and use the actual last pulse time ℓ (no truncation is active). Reverse the zero prefix from t back to ℓ. It stays zero because the subsequent boundary is zero. At time ℓ−1 its only 1 before z is at address 0, due to reversal across that pulse. At time v with 1≤v<ℓ the rightmost 1 before z is at address ℓ−1−v: the outer coefficient is one and inverse boundary sources from older pulses cannot reach it. In particular the preceding address ℓ−1 cannot be hot at time v, since its eligibility window includes that 1. At v≥ℓ it cannot be hot either, since pulse ℓ lies in the forbidden interval [ℓ,v] for that address. This proves a permanently zero hot feeder for the surviving block at all update times. All its sites have zero parity histories by eligibility. Each update of their hot indicators is therefore precisely prefix XOR on that block.

For clarity, in the bulk the predecessor of a surviving block, address a+t−1, likewise cannot be hot at any update time v≥1: its length-(v+1) window reaches the 1 at a+t−1−v, obtained by reversing the original 1 at a−1. All possible boundary corrections are strictly left of that 1.

## Sharp coupling

Use the same iid fair final parity for both clocks, since each affine parity map is invertible, and the same independently sampled entrance hot indicators on the named coordinates. The bulk blocks are identical. In the earlier leading block pad the later block's omitted hot indicators with zeros before applying L^t. This returns exactly the later integer law, because a triangular causal prefix map with leading zero data restricts to the same prefix map on the suffix. Thus outputs differ iff there is a nonzero input in the omitted eligible block. In that event a 2 occurs in the omitted *output* interval too, since the leading submatrix is invertible. The later clock cannot have a 2 there. This separates the two laws and attains the coupling bound. A first nonzero at j requires at least j+1 leading parity zeros, giving the displayed sum.

## One edge cluster with a binary time phase

Take homogeneous u and n·2^(−t)→s, fixed ℓ, t→τ in the 2-adic integers. With probability 1−2^(−ℓ) there is no leading block; otherwise its limiting length G has law P(G=k)=2^(−k−1), k≥0, and the edge mark is the Hamming weight of L_G^τ applied to G iid Bernoulli(u) inputs. Independence from the limiting bulk follows by truncating the leading run at t and discarding the first 3t sites of the bulk, as in the fair-mark note; here the marks are sampled at the named entrance coordinates and are independent of the final parity. The probability the edge is cold is exactly 1−2^(−ℓ)u/(1+u) in the limit for every τ, by invertibility. The mean size depends on phase. For ℓ=0 and u=1/4 it is 1/4 at τ=0 (identity), 1/3 at τ=1 (prefix XOR), and 5/16 at τ=−1 (first differences); sum the contribution of slot j with weight P(G≥j)=2^(−j). The edge is cold with probability 4/5 in all three cases.

## Literal replay and archive transfers

This checks the deterministic leading/bulk block formula on 138,684 small integer strips, including arbitrary clocks and all-binary or strongly imbalanced hot bits.
```js
let checked=0;
for(let n=1;n<=6;n++)for(let t=0;t<=6;t++)for(let b=0;b<1<<t;b++)for(let a=0;a<3**n;a++){
 let x=[],v=a,ell=0;
 for(let j=0;j<n;j++){x.push(v%3);v=Math.floor(v/3)}
 let y=x.slice();
 for(let k=0;k<t;k++){
  let w=b>>k&1;if(w)ell=k+1;
  for(let j=0;j<n;j++){y[j]=Math.abs(y[j]-w);w=y[j]}
 }
 let z=y.map(h=>h&1);
 for(let i=0;i<n;){
  if(z[i]){i++;continue}
  let j=i+1;while(j<n&&!z[j])j++;
  let s=i?i+t:ell, h=x.slice(Math.min(s,j),j).map(h=>h>>1);
  for(let k=0;k<t;k++)for(let u=1;u<h.length;u++)h[u]^=h[u-1];
  for(let u=0;u<h.length;u++)z[s+u]=2*h[u];
  i=j;
 }
 if(y.join("")!==z.join(""))throw Error([n,t,b,a,x,y,z]);checked++;
}
console.log(checked);
```
* [May full versus fixed-HP tilings](https://github.com/eliottcassidy2000/math/blob/15a6ad91ccbc8fce29e18794bc7e8598a545d1df/07-reflections/full-vs-fixed-hp-tiling-duality.md): a fixed coordinate family can be represented by padding before transport; this suggests the frozen prefix in the same larger block.
* [August exceptional two-star channel](https://github.com/eliottcassidy2000/math/blob/d19e5cb9c713ae9bac40fb6cc4a7a38669776c35/01-canon/theorems/THM-3171-global-high-channel-cell90-floor-and-all-width-uniform-two-star-law.md): isolate the one exceptional lane rather than applying the bulk test there. Here the edge is the only block whose survival set changes with the supplied pulse clock.
* [November Hamiltonian first-creator genealogy](https://github.com/eliottcassidy2000/math/blob/cd8761ba12855d61038424b0c692783c0b098ba0/01-canon/theorems/THM-4922-first-creators-of-hamiltonian-path-counts-converse-fibers-endpoint-genealogy.md): an exact earlier witness is stronger than a final count. Here the first selected input in the omitted strip gives a disjoint-event sum.
