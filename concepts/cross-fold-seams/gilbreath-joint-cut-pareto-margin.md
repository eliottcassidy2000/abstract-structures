# Gilbreath: joint cut edits, not a product of marginal boxes

The [middle-out release](lucas-band-sparse-defect-sweep.md) and the [one-to-six comparison word](https://github.com/eliottcassidy2000/math/commit/9cdd5d7d08b34409ee3e3da7771651929f5a5b57) refer to the same apex at prime depth 63,645 but different cut boxes. The following keeps both caps on **one** integer trajectory.

**Finite exact result.** In the cap-three, fixed-parity box at cut 44, let E be the number of frozen cap violations there and L the number of violations three difference rounds later at cut 41. Among trajectories with apex 2, the possible late counts and their minimum early costs are

    L                 6  7  8  9  10
    minimum E         1  2  2  3   6

Thus the cited one-to-six witness is jointly Pareto optimal; every hot trajectory with one early violation must have **exactly** six late violations. This is not a causal Hamming amplification from a known prime word. Neither the earlier nor the later boxed edit space consists of actual prime perturbations.

## Exact transfer and replay

Read the early row left to right, retaining its last three symbols. Each new symbol emits one late symbol by three rounds of absolute differences on the four-site window. Charge both corresponding cap violations when their marks are emitted. Keep the current suffix length of extreme late symbols (0 or 3), clipped at 36, and toggle the apex bit when a length-36 suffix closes one of the four named starts. Keep the minimum early cost at each state (memory, late cost, capped suffix length, apex bit). Every word appears, and two histories with the same state have the same set of future transitions and costs. This gives a minimum with a single consistent trajectory; keeping extra cut ledgers just adds counters and local outputs.

```js
const top = [..."010110000122232223222322332233333222322332232"].map(Number);
const low = [..."010010111111333333333222222322323333222223"].map(Number);
if(top.length!==45||low.length!==42)throw Error("width");
function apex(a){while(a.length>1)a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));return a[0]}
let M=new Map([[ "0,0,0,0",0 ]]);
for(let i=0;i<top.length;i++){
  const next=new Map();
  for(const [key,E] of M){
    const [mem,L,len,bit]=key.split(",").map(Number);
    for(let b=0;b<2;b++){
      const x=(top[i]&1)+2*b, v=(mem<<2)|x;
      let l=L,s=len,h=bit;
      if(i>=3){
        const d=apex([v>>6&3,v>>4&3,v>>2&3,v&3]);
        if((d&1)!==(low[i-3]&1))throw Error("parity");
        l+=+(d>low[i-3]);
        s=(d===0||d===3)?Math.min(36,s+1):0;
        if(s===36&&[0,2,4,6].includes(i-38))h^=1;
      }
      const k=[v&63,l,s,h].join(","),e=E+(x>top[i]);
      next.set(k,Math.min(next.get(k)??Infinity,e));
    }
  }
  M=next;
}
const best={};
for(const [k,e] of M){const [,l,,h]=k.split(",").map(Number);if(h)best[l]=Math.min(best[l]??Infinity,e)}
if(JSON.stringify(best)!==JSON.stringify({6:1,7:2,8:2,9:3,10:6}))throw Error(JSON.stringify(best));
```

The proof applies to two cuts at any fixed separation k with bounded alphabet: retain the last k symbols and emit the exact local difference. It is not a uniform small-state claim when the separation itself grows.

## Counting at the same seam identifies the indispensable early edit

Keep the early cost as a state instead of minimizing it; propagate counts by addition and the union/intersection of the frozen-violation supports by bitwise OR/AND when paths merge. The resulting low-cost slice is:

| Early cost | Late cost | Number of full top words | Forced early violations | Possible early violations |
|---:|---:|---:|---|---|
| 1 | 6 | 1 | 9 | 9 |
| 2 | 6 | 2 | 9 | 0,2,9 |
| 2 | 7 | 3 | 9 | 1,3,5,9 |
| 2 | 8 | 3 | 4,9 | 4,9 |

There are no other hot words of early cost at most two. This proves uniqueness of the 1-to-6 comparison word within these two box specifications. More strongly, merely pinning site 9 back to its certified value rules out every hot trajectory in the low-cost slice, even though it does not pin the other free magnitudes or any entire later cut.

The update is exact because all histories that share the state admit the same next choices. For a transition with violation singleton mask m, take (new count, old union OR m, old intersection OR m); for coincident states add counts, OR unions, and AND intersections. At the end group the accepting states by the two costs with the same merge. Only the integer trajectory in the fixed cap-three model is being counted; no assertion about allowable prime perturbations follows.

## Variable-parity escape has a three-pair address cube

Switch models: follow the [pinned-site parity syndrome](https://github.com/eliottcassidy2000/math/commit/70993df1f67ed5e28eff80b27058b7cb44de6c88). Site 9 is held at literal 1 and every other magnitude may range through 3. Now charge only *top parity changes*. The eight minimum escape supports are exactly the eight transversals of
`{0,32} × {5,37} × {8,40}` (one site in each duad).

Indeed in the reported 45-column syndrome the only unordered triple of distinct nonzero column values XORing to 477 is {1,60,480}; each value occurs twice at the listed offsets. Repetition or zero would reduce the representation to at most two columns, which is excluded by the original syndrome test. The 32-offset is a genuine repeated column, not a choice about the magnitudes.

Consequently no single additional protected parity can raise the escape distance. The **only** two-element additional protection sets that do raise it are the full duads. Protecting any one full duad raises the minimum to exactly four, with eight minimal escape supports. Even protecting all six sites at once leaves the same four-change distance and eight minimal supports: the surviving value pattern is {3,30,512,960}, whose available positions are {1,33}, {4,36}, {12,44}, and {41} (site 9 is already fixed). A representative is {1,4,12,41}. The counts can be verified by scanning the original 45 columns, skipping protected sites; for each accumulated XOR keep the minimum cardinality and add counts when minima tie. This is a parity-channel statement with one literal-height pin, not the all-numeric-cap three-pin certificate in the linked note.

## Numeric caps select four single parity pins that block every escape

Now restore the full numeric caps and keep site 9 at literal 1, as in the [weighted Pascal fold](https://github.com/eliottcassidy2000/math/commit/b9605fe81efed0dd91fd434e9a61fa6a5d9a6195). Independently replay its exact finite algorithm with each of the 45 sites additionally protected at its observed parity. The complete set of sites changing the eight-change optimum is

    extra parity site   1   3    32   39   40   41   43
    new escape cost    14  15    ∞    ∞    ∞    ∞   10

All other sites leave the cost at eight. In particular **any one of sites 32,39,40,41 is a permanent blocker in this model**: unlike the extra site 9 magnitude pin, this second pin is only on parity. The sites with any effect are necessarily in the intersection of the four published minimum supports, so only seven scans are needed when those supports are known. For site 43 the unique length-25, start-16 optimum gives cost ten. With both 43 and 1 protected it rises to 15; with 43 and 3 protected there is no escape. Both statements follow from the same fold with the relevant coordinate costs set to infinity.

Replay: append `for(let i=0;i<n;i++){const f=[9,i],d=Math.min(small(f).best,large(f).best);if(d>8)console.log(i,d);}` to the linked source's verified code. This is another finite cap-box claim, not information about prime parity variations outside the guard.

## Height promotions change which parity guards work together

Use the [parity-and-promotion fold](https://github.com/eliottcassidy2000/math/commit/86d055481ea75f2f57632c90a74a5184d77344af), keeping literal 1 at site 9. The 16 subsets S of {32,39,40,41} give the following complete finite frontier. In each nonempty row the pair (height promotions, parity changes) is the componentwise minimum, and enlarging the promotion budget does not improve the parity distance:

- If S is a nonempty subset of {39,41}: (1,3).
- If S meets {32,40} but omits 41: (2,4).
- If S meets {32,40}, contains 41, and omits 39: (2,6).
- If S meets {32,40} and contains both 39 and 41: (4,6).
- With no additional guards there are two nondominated pairs, (0,8) and (1,3).

In particular one soft guard (41) increases the parity price of a hard guard from four to six without changing the promotion threshold. The other soft guard (39) can then increase the height price from two to four without changing the parity minimum. The two triples {32,39,41} and {39,40,41} thus give the entire four-guard protection. No two guards do. At the intermediate (2,6) threshold the fold selects only the length-35 interval starting at 10. At the (4,6) threshold it selects only the length-33 interval starting at 12. Thus guards can change which geometric window provides the escape, not just its cost.

Replay using the linked code: replace its final loop with a scan of subsets of [32,39,40,41], calling frontier([9,...S],21). There are 21 cap-two sites, so that loop covers the entire feasible promotion range. This is a boxed integer-cone experiment only.
