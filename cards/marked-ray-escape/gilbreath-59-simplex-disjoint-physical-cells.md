# The 34-frame simplex can use 68 different physical cells

On the 18 admissible 59-label shapes, the [tight 34-frame distance-18 block](https://github.com/eliottcassidy2000/math/blob/be2d3073a7c413323f23a966311431e9f49327d9/research/gilbreath_homogeneous_59_exact_two_tap_all_returned_distances_20261214.md) originally priced faults on returned copies. The same columns now have a **vertex-disjoint two-cell realization**. In this one block, a persistent fault in one physical Rule 90 cell can corrupt only one returned frame, even if a source cell's value would otherwise be reused across queries. This means faults at physical *addressed cells*; a fault in the underlying gap tape can propagate to many cells and is not covered.

For each frame below XOR its two named addresses (depth:offset, zero based). The 68 addresses are all distinct:

```
0:48  7:10
0:53  29:27
0:27  21:33
9:4  45:5
0:45  29:28
1:12  20:30
22:3  28:28
1:16  34:13
19:18  33:11
16:2  44:9
4:5  33:7
0:37  36:18
0:38  35:16
20:28  41:9
0:1  57:0
5:48  7:3
1:22  40:7
11:7  22:22
28:26  51:1
19:32  29:0
17:39  28:5
20:21  55:2
33:13  56:1
1:25  45:1
26:20  40:2
18:19  51:6
0:3  25:27
0:13  38:14
0:47  21:0
12:11  12:37
39:11  45:12
14:21  38:16
26:1  26:28
5:40  44:13
```

Every pair of shapes differs in exactly 18 returns. Hence the block corrects any f persistent addressed-cell faults and e marked cell erasures whenever 2f+e≤17 (discard the containing return for each erasure). The length 34 is still optimal for distance 18 by the existing pair-count bound, even with unrestricted binary frames. Concatenating this same physical block no longer increases the persistent-cell tolerance; this is not a general all-distance persistence theorem.

## Search and exact check

Each target frame column is the XOR of two 18-bit raw columns, one bit for each named shape. List **all address pairs** producing that column, not just the first realization. The choice is a matching with one edge from each frame's list. In the present bank a few frames have unique address realizations, so resolve those first, then backtrack through the rest. The displayed certificate suffices independently of the search.

Prepend the [pinned 59-shape mask replay](https://github.com/eliottcassidy2000/math/blob/7c5b474f9beac384b3476c061186cee39e3d5e16/research/replay_gilbreath_homogeneous_59_universal_three_optimal_two_20261214.js) through the definition of byAddress and immediately before const C. Then:

```js
const T=[["0:48","7:10"],["0:53","29:27"],["0:27","21:33"],["9:4","45:5"],["0:45","29:28"],["1:12","20:30"],["22:3","28:28"],["1:16","34:13"],["19:18","33:11"],["16:2","44:9"],["4:5","33:7"],["0:37","36:18"],["0:38","35:16"],["20:28","41:9"],["0:1","57:0"],["5:48","7:3"],["1:22","40:7"],["11:7","22:22"],["28:26","51:1"],["19:32","29:0"],["17:39","28:5"],["20:21","55:2"],["33:13","56:1"],["1:25","45:1"],["26:20","40:2"],["18:19","51:6"],["0:3","25:27"],["0:13","38:14"],["0:47","21:0"],["12:11","12:37"],["39:11","45:12"],["14:21","38:16"],["26:1","26:28"],["5:40","44:13"]];
if(T.length!==34||new Set(T.flat()).size!==68)throw Error('shared cell');
if(!T.flat().every(p=>byAddress.has(p)))throw Error('missing address');
const cols=T.map(([a,b])=>byAddress.get(a)^byAddress.get(b));
for(let i=0;i<18;i++)for(let j=0;j<i;j++)
 if(cols.reduce((s,x)=>s+(((x>>i)^(x>>j))&1),0)!==18)throw Error('distance');
console.log({frames:T.length,distinct:T.flat().length,distance:18});
```

This turns the marked four-vertex XOR cue into a separate physical guarantee: the two cells forming a return are kept as a named pair, and no physical address is silently shared by different returns. It is finite shape recovery, not a prime-wall result.
