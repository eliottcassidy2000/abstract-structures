# The exact pulse reserve after a dyadic Gilbreath append batch

Use the [shared anchored batch guard](https://github.com/eliottcassidy2000/abstract-structures/blob/42775245446f16504d6c437736c22f51982e1e0c/abstract-concepts/gilbreath-shared-binary-suffix-many-capped-appends.md). The [Pascal pulse-loss bound](https://github.com/eliottcassidy2000/math/blob/2fdaa3af7a03f19d9f42b2564678a766cb0681f4/research/weil-gilbreath-batch-guard-pascal-renewal-loss.md) uses just the old pulse count. With the **ordered** old tape, a power-of-two batch determines the **exact** number of retained pulses in the worst case, with a linear-time count.

Let the old edge (B) have length (n), assume old heights and append values are bounded by (H\ge2), and take (r=2^q) appends. At some depth (t), the incoming binary suffix has paid the pulse cooling threshold for width (r); all (r) new edges are binary at depth (t) and in the rest of their staircase. Put (y(i)) for the (r)-th new edge between (i=t) and (n+r-1). Exact XOR then gives
```
y(i+r) = y(i) XOR B[i],   t <= i < n.
```
Indeed the (r)-th forward difference of (y) is the old edge on these sites, and in characteristic two ((1+E)^r=1+E^r).

## Exact minimum over first-batch choices

For each residue class modulo (r), begin at the first index in ([t,t+r)). Assign its seed 0 and take cumulative XOR using the old tape on that class. If this produces (u) ones in (ell) positions (including the seed and terminal position), switching the seed produces exactly (ell-u) ones. The exact worst retained pulse count is
```
W_new = Σ_classes min(u, ℓ−u).
```
For attainability, every parity vector across the (r) new edges at depth (t) is possible: each pre-cooling parity update is affine unit triangular in the (r) registers, so the full update from append parities is invertible. The (r) seed values of (y) are in bijection with that vector, by the triangular Pascal transform of its first (r) times. All parity choices can even be launched using positive half-gaps 1 or 2. Thus the minimum is exact over the full capped family, not just an unconstrained binary relaxation. No appeal to independent random phases is necessary.

## A single actual guard reaches 142 capped appends in two stages

At each anchor use cap (H=64), and choose (t) to be the first depth just after crossing the width-(r) pulse threshold. Price a second capped batch by the shared-guard inequality applied to the retained suffix of (y). Exact examples:

| Old prime | Original one-batch certificate | First dyadic batch r | Depth t | Exact minimum retained pulses | Certified second batch | Total |
|---:|---:|---:|---:|---:|---:|---:|
| 50,021 | 34 | 16 | 2,275 | 1,354 | 26 | 42 |
| 100,003 | 63 | 8 | 1,091 | 4,132 | 63 | 71 |
| 299,903 | 127 | 32 | 5,110 | 10,130 | 110 | **142** |
| 299,903 | 127 | 64 | 12,240 | 6,527 | 71 | 135 |

At the last anchor, two appends already give an intriguing **one-shot gain** in the worst-case named suffix: the reserve becomes at least 12,855, compared with the old count of 12,819, even after discarding the first 243 depth positions of the new edge. That is not a self-renewing guarantee at every anchor. Nor is 142 asserted to be the true largest universally safe batch; it is the strongest two-stage certificate here.

## Replay

Use the right-edge construction in the shared-guard card to obtain (B,D,n); (D) is the start of its old binary suffix. The following replaces the loop's checkpoint print, using its `price` and `guaranteed` functions. There (n) is the **last** valid array index, so the loop uses `<=n`.

```js
for(let r=1;price(r)<W;r*=2){
 let t=D,paid=0;
 while(paid<=price(r))paid+=B[t++];
 let reserve=0;
 for(let i=0;i<r;i++){
   let z=0,u=0,len=0;
   for(let j=t+i;j<=n;j+=r){
     u+=z;len++;z^=B[j];
   }
   u+=z;len++;
   reserve+=Math.min(u,len-u);
 }
 console.log(p,r,t,paid,reserve,guaranteed(reserve),r+guaranteed(reserve));
}
```

The prime-2 inference preserves the order of every first-hit check inside both batches. To obtain indefinite renewal, one would need an invariant that reestablishes a large ordered reserve after each batch while accommodating a growing cap. These calculations do not supply it.
