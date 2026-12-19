# The prime wheel breaks the spatial 2/7 first-hit packing

The [integer spacing bound](https://github.com/eliottcassidy2000/math/blob/ecc8c1fb21bc504aa103abc7e8b6f245642490be/research/littlewood-gilbreath-shift-three-first-hot-cap-staircase.md) permits density 2/7 by alternating spacings 3,4. We add exact local wheel tests, using the [shift-three first-hit catalogue](https://github.com/eliottcassidy2000/abstract-structures/blob/129675b88d1439a969820966e5e1eab92e29a1ae/abstract-concepts/gilbreath-shift-three-sharp-depth-five-real-equal-apices.md) as a starting point. Here the cap holds over the whole interval but there is **no limit on the number of long gaps**. “First” uses positive depths only; counting row zero can only shrink the set at a given positive depth.

| First hot depth | Gap cap 10 | Gap cap 12 | Gap cap 14 |
|---|---:|---:|---:|
| 4 | 1/4 | 4/15 | 3/11 |
| 5 | 4/15 | 4/15 | 4/15 |

These are upper densities, not claimed sharp: in a finite interval of N eligible start indices there are at most the respective fraction of N plus an absolute bounded fringe. The bounds apply to consecutive-prime blocks under the stated cap. As usual wheel exceptions at tiny starting primes contribute only a fixed fringe.

## Which packing patterns fail

Write a spacing 3 as a marked gap between first-hit start indices. The local spacing theorem gives minimum separation 3 and forbids two consecutive spacings 3. The following additional bans come from the prime wheel:

* At depth 4 and cap 10 there is no spacing 3 at all.
* At depth 4 and cap 12, and at depth 5 up to cap 14, the consecutive spacing pattern 3,4,3 is impossible.
* At depths 4 and 5 up to cap 14, 3,4,4,3 is impossible. **The middle mark is essential:** the raw dyads at starts 0 and 11 need not be impossible unless the independent first hit at column 7 is imposed.
* At depth 4 and cap 14, 3,4,3 does occur in the admissible census (one word), but 3,4,3,4,3 does not.

For the 4/15 claim charge (4g-15) to each spacing (g). A spacing 3 costs -3. Before the next 3, either a spacing at least 5 pays for it, or there must be at least three 4s. For the 3/11 claim use charge (3g-11). Group 3s linked by a single 4: every group is a singleton or a pair. Such a group owes 2 or 3, and the spacings between groups contain either one spacing at least 5 (pays 4) or at least three 4s (pay 3).

## Replay of the exact local exclusions

Use the peer's `scan(r,M)` right-edge search from the linked cap staircase, recording each accepted word in an array, not just the best. It gives respectively 0,2,8 words at depth 4 and 2,10,40 at depth 5, for half-gap caps 5,6,7. Its words have named hot columns 0 and 3. Join them at the listed offsets, enforcing identical overlap; if not overlapping, enumerate every positive bridging gap up to the cap. Check each completed word for admissibility at all primes at most the number of sites. The following glue test uses an exact ordinary-gap wheel.
```js
function join(H,r,C,starts,extra=[]){
  function hot(w){
    w=w.slice();
    for(let d=w.length-1;d>0;d--){
      if(d<w.length-1&&w[0]>1)return false;
      for(let i=0;i<d;i++)w[i]=Math.abs(w[i]-w[i+1]);
    }
    return w[0]>1;
  }
  function admiss(w){
    let n=0;const O=[0];
    for(const h of w)O.push(n+=2*h);
    const P=[];
    for(let p=2;p<=O.length;p++){
      if(P.some(q=>p%q===0))continue;
      P.push(p);
      if(new Set(O.map(x=>x%p)).size===p)return false;
    }
    return true;
  }
  let F=[[]];
  for(const s of starts){
    const G=[];
    for(const a of F)for(const h of H){
      if(s<a.length&&!a.slice(s).every((x,i)=>x===h[i]))continue;
      const pre=a.slice(0,s);
      function bridge(){
        if(pre.length<s){
          for(let x=1;x<=C;x++){pre.push(x);bridge();pre.pop();}
          return;
        }
        const w=[...pre,...h];
        if(admiss(w)&&extra.every(x=>x+r+1>w.length||hot(w.slice(x,x+r+1))))G.push(w);
      }
      bridge();
    }
    F=G;
  }
  return F;
}
```
Use `join(H,r,C,[0,7])` for 3,4,3; `join(H,r,C,[0,11],[7])` for 3,4,4,3; and `join(H,4,7,[0,7,14])` for 3,4,3,4,3. These are necessary-pattern exclusions for bounded interior windows, not a claim about the anchored Gilbreath wall.

## Sharper bounds from individual hot windows

The dyad catalogue alone does not detect a terminal singleton. Enumerating *individual* first-hit windows and joining them with named spacings gives the improved table, still with no count limit on gaps above 8:

| First hot depth | Gap cap 10 | Gap cap 12 | Gap cap 14 |
|---|---:|---:|---:|
| 4 | 1/4 | 1/4 | 4/15 |
| 5 | 1/4 | 1/4 | 1/4 |

At depth 5, a spacing 3 can never be followed by 4. It cannot be followed by 3 either, so each such 3 pairs with a spacing at least 5; their total is at least 8. At depth 4 and cap 12, 3,4,4,4 already fails, and the earlier branches 3,4,3 and 3,4,4,3 fail. Thus after a 3 there are at most two 4s before a spacing at least 5 (apart from a bounded fringe). Again the 5 compensates the 3 at baseline 4. At depth 4 and cap 14, keep the group-of-one-or-two rule above. A pair `3,4,3` incurs debt 5 in the charge 4g−15. If no spacing ≥5 follows it before the next 3, there must be at least five intervening 4s (joining a new 3 after one, two, three or four all fails), enough to pay 5. A singleton debt 3 is paid by either a ≥5 or three 4s. These are upper bounds; no sharp extremal prime density is asserted.

The local results correspond to these exact counts for completed patterns, columns ordered by half-gap caps 5,6,7:

| Depth | Spacing pattern | Counts |
|---|---|---|
| 5 | 3,4 | 0,0,0 |
| 4 | 3,4,4,4 | 0,0,54 |
| 4 | 3,4,3,4,4,4,3 | 0,0,0 |
| 4 | 3,4,3,4,4,4,4,3 | 0,0,0 |

For a minimal independent replay, generate all length r+1 words with entries 1..C, and filter to left first positive hit r and the residue test `admiss` above. Replace the initial `starts` by prefix sums of the spacing pattern, including 0; now use all these single windows as H in the same `join` and omit `extra`. There are 10,40,79 single words at r=4 and 13,68,159 at r=5. Each correct overlap is imposed exactly, and every nongluable prefix stays impossible. With spacings 3 and 4 all joins overlap for these two depths.

## Depth-five cap 14: local sharpness of the counting argument

The [longer-window results](https://github.com/eliottcassidy2000/math/blob/e9f735b80dc3f9dc514b6d26e76e931b38e1c9fb/research/gilbreath-first-hit-spatial-density-longer-wheel-blocks.md) give stronger bounds in five other cells of the table. For the remaining cap-14 depth-five case, the minimum possible sum of k successive mark spacings is exactly 11,15,20,24,28 for k=3,4,5,6,7, respectively. In particular using independent blocks with 5, 6, or 7 spacings cannot improve the density bound 1/4. This does not imply that arbitrarily long blocks reach density 1/4.

| k | Minimum | Witness spacings | Witness half-gaps |
|---:|---:|---|---|
| 3 | 11 | 3,5,3 | 2,3,1,5,4,3,2,1,6,5,3,7,6,5,3,1,6 |
| 4 | 15 | 3,5,4,3 | 2,3,1,5,4,3,2,1,6,5,3,7,6,5,7,3,2,3,4,3,6 |
| 5 | 20 | 3,5,3,6,3 | 6,5,7,3,2,3,4,3,6,5,7,3,2,3,4,5,1,6,5,3,7,6,5,4,3,6 |
| 6 | 24 | 3,5,3,5,5,3 | 2,3,1,5,4,3,2,1,6,5,3,7,6,5,3,1,6,5,4,5,6,3,4,2,6,7,6,6,6,2 |
| 7 | 28 | 3,5,4,3,5,4,4 | 3,4,6,2,3,4,3,2,6,7,5,1,6,5,3,7,6,5,4,3,6,5,7,3,2,3,1,5,6,7,6,5,6,1 |

The replay enumerates all ordered compositions into k parts >=3 up to the target sum. Discard any with a spacing 3 immediately followed by 3 or 4 (proved above). Use the prefix sums of each remaining composition as starts in the `join` replay, with the 159 admissible individual windows for depth 5 and cap 14. Test totals in increasing order. Single-window and multi-window admissibility apply at the entrance of each new block, so absence below the displayed minima is exhaustive. Extra unmarked hits would not invalidate the lower bound: it holds for any chosen k+1 first-hit columns, and the witness spacings 3,4,5,6 cannot contain an additional hit unless a spacing 6 splits as 3+3 (already forbidden).
