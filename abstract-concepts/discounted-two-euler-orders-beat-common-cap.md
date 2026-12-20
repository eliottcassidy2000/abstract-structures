# Two Euler orders can beat the optimal common-order cap test

In the [finite cap question](https://github.com/eliottcassidy2000/abstract-structures/blob/62c2a4883808dbf6219ff00d242c628abade86b7/abstract-concepts/gilbreath-critical-tape-budget-cyclic-euler-phases.md), take binary shared-state width 3, stride 1, M=16 labelled edges, K=2 tapes and q=83/100. Both tapes enter their cycles after L=3 appends from the marked entrance. Two different Euler orders using equal weights fit the entire late mass under the uniform edge caps, but no two phases of a common Euler order fit, even with adjustable weights.

Label each edge by its four-bit word interpreted as an integer; source and destination are its first and last three bits. Use the cycles

    [0,1,2,4,9,3,6,13,10,5,11,7,15,14,12,8]
    [7,15,14,13,10,5,11,6,12,8,0,1,2,4,9,3].

If an edge occurs at ranks i,j (starting with rank zero), its late mass is q^3(1−q)(q^i+q^j)/(2(1−q^16)); the peak is approximately 0.0591432140, below 1/16. In a common Euler order the best two gaps are 8 and 8; the necessary condition is 2(1−q^8)≥16q³(1−q), which fails.

Exact finite replay (all comparisons integer):
```js
const orders = [
  [0,1,2,4,9,3,6,13,10,5,11,7,15,14,12,8],
  [7,15,14,13,10,5,11,6,12,8,0,1,2,4,9,3],
];
for (const a of orders) {
  if (new Set(a).size !== 16 ||
      a.some((e,i) => (e & 7) !== (a[(i+1)%16] >> 1))) throw Error("order");
}
const P = i => 83n**BigInt(i) * 100n**BigInt(19-i);
if (!(200n*(P(0)-P(8)) < 16n*17n*P(3))) throw Error("common order");
for (let e=0;e<16;e++) {
  const [i,j] = orders.map(a=>a.indexOf(e)); 
  if (16n*17n*(P(3+i)+P(3+j)) > 200n*(P(0)-P(16))) throw Error("cap");
}
```

This is a strict improvement in the finite late-cap construction, not a determination of the optimal TV (where the early prefix also contributes), the growing-width critical curve, or any prime attainment.
