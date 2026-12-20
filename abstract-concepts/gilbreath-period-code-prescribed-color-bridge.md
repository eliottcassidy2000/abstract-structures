# Gilbreath: the period code prescribes the wheel bridge colors

This strengthens the *local search predicate* in the [nonflipping rank bridge](https://github.com/eliottcassidy2000/math/blob/0b04caccfa5915e69a804cbd10ecf62b1d9d5426/research/littlewood-gilbreath-cap-six-binary-cooling-depth118.md), using the [twelve parity checks](https://github.com/eliottcassidy2000/abstract-structures/blob/b45da3b73d0932a7a7f56d3f460d3ed976af873d/concepts/local-update-global-read/gilbreath-cap-six-period-64-twelve-parity-checks.md). It is a congruence filter on cap-six cones, not an exclusion in the uncapped problem or proof at the wall from prime 2.

Let the target have K sites, 65 <= K <= 128. Set B=K−64. Pick two synchronized B-site arms at ranks 0 through B−1 and 64 through K−1. Work in half-gap coordinates: the color of a site is its coordinate parity, up to one fixed common flip which has no effect on the following even-weight checks. The missing ranks B through 63 are the interior of the connecting path between the arms. A shortest-hop test without colors can join the arms but need not close the earlier depth-51 recurrence.

**Exact completion law for the missing colors.** With an arm's B colors fixed, the 64-bit code has zero or exactly 2^max(0,52−B) completions. When B <=52 there are always this many; when B>=52 the first 52 colors determine the entire block, and the remaining B−52 observed colors may veto it. This follows from the monic recurrence (1+S)^52: any first 52 colors extend uniquely, and the extension has period dividing 64 because (1+S)^64=(1+S^64). In particular when K>=116 there is **at most one** prescribed interior color word. At K=114 there are exactly four potential color words per matched first arm, not 2^14 arbitrary ones.

**Exact geometric follow-through.** For each allowed interior word, begin with the singleton set containing the last site of the first arm. For each required interior color, take the union of outgoing neighbors on the increasing gap-at-most-six graph, retain only vertices of that color strictly before the second start, and at the end require an edge into that start. This detects existence of an actual path with the required coloring. It does not replace the final integer apex test. At most six forward neighbors per vertex occur; the fixed-word bridge is linear in the bridge length times the size of the wheel component.

An equivalent implementation carries a twelve-bit syndrome as a state. Give position j a mask W_j whose bit a (0 <= a < 12) records whether j−a is a submask of 52. XOR W_j when position j is colored one. At rank 64 accept only syndrome zero and a valid final edge. These are the first twelve checks of (1+S)^52. On a 64-periodic board the output is annihilated by (1+S)^12, so twelve zeros determine the whole output. Inside an increasing bridge, memoize (rank, vertex, syndrome) for a fixed destination. While building the paired arms, memoize (rank, first vertex, second vertex, syndrome). Dropping the syndrome merges distinct possible completions and is not valid for this stronger test.

**Pilot replay, K=114, wheel through 19.** Start with the 234 normalized components from the pinned wheel code with K=114. The uncolored rank bridge accepts 30 of them. Replacing its final hop-budget condition by the twelve-bit bridge test accepts 18, all within the original 30. No statement about prime realizability is implied. The check removes 12 components before the next wheel prime is introduced.

```js
// Inside Littlewood's pass(w), with the original x,N,c,next,s2,dist,B:
const W=new Uint16Array(64);
for(let a=0;a<12;a++) for(let b=0;b<=52;b++)
  if((b&52)===b) W[a+b]^=1<<a;
const brMemo=new Set();
// For each s2 clear brMemo as well as the old paired-arm memo.
function bridge(k,i,z){
  if(dist[i]>65-k || s2-i<65-k) return false;
  if(k===64) return z===0;
  const key=(k*N+i)*4096+z;
  if(brMemo.has(key)) return false;
  for(let u=i+1;u<next[i]&&u<s2;u++)
    if(bridge(k+1,u,z^(c[u]?W[k]:0))) return true;
  brMemo.add(key);
  return false;
}
// Add argument z to walk. Initially z=c[s1]?W[0]:0.
// In each paired step at rank k XOR c[u]?W[k]:0.
// Change its memo key to ((k*N+i)*N+j)*4096+z.
// At k===B, return bridge(k,i,z) in place of the old hop test.
```
