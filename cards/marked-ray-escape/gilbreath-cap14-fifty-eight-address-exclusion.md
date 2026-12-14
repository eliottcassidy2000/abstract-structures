# Cap-14 mode 2: the 58-label address exclusion

One layer below the [59/60-address exclusion](https://github.com/eliottcassidy2000/math/blob/023d44e222c61a262064ec27b6b64b71416b9fd3/research/gilbreath_cap14_address_exclusions_59_and_60_20261214.md), full gaps ≤14 and second absolute differences 2 mod 3 have exactly **72** admissible ordered shapes of length 58. No such shape has a starting address at most 10^22 on the wheel through **227**, after checking small prime starts separately. Consequently actual consecutive-prime strips of this mode starting at or below 10^22 have at most **57 labels**. Taking the initial 58 labels also excludes any longer run in that range.

Retain the existing 89-wheel bound on shape length from the [extremizer analysis](https://github.com/eliottcassidy2000/abstract-structures/blob/87896f247ed03cfd8bd4501f9d015e11b89e07d9/cards/marked-ray-escape/gilbreath-cap14-extremizers-and-first-wheel-address.md). Enumerate cumulative offsets with exact per-prime masks, then apply the same sorted CRT stage and address tests to each length-58 word. The spans, with multiplicities, are 426(4), 432(8), 436(16), 444(2), 448(2), 450(2), 456(4), 458(2), 462(16), 466(16).

Counts of ordered (shape,start) pairs up to 10^22, for starts above 241:

| Last wheel prime | Pairs |
|---:|---:|
|79|1,195,848|
|83|493,072|
|101|48,223|
|127|2,070|
|163|108|
|211|8|
|227|0|

For the conclusion at 227, the existing direct small-prime scan through start 241 handles the whole excluded initial range, including any start that equals a wheel prime. At 211 the eight residual pairs have eight distinct ordered shapes. Shape admissibility has not changed: larger primes can remove addresses in a finite range without exhausting all starts modulo themselves.

## Replay patch

Use the [pinned exact replay](https://github.com/eliottcassidy2000/math/blob/051e4a95fae7d0dd98fb2be6d5ad020368b3d309/research/replay_gilbreath_cap14_absolute_starts_20261214.js). Add `58:[]` to the `out` object in `shapes()`. Keep the ordinary small-start scan, and replace the last block beginning `const S=shapes()` by:

```js
const O=shapes()[58], Z=O.map(A=>audit(A,10n**22n));
const ans=[79,83,101,127,163,211,227].map(p=>Z.reduce((s,z)=>s+z.count[p],0));
if(O.length!==72||ans.join()!=='1195848,493072,48223,2070,108,8,0'||Z.filter(x=>x.count[211]).length!==8)
 throw Error('58-address census');
console.log(ans);
```

This is a finite arithmetic exclusion for a fixed cap and mode, not a cap-independent Gilbreath estimate.
