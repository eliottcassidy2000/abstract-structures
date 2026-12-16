# Seventeen edges, eight reads, and exactly eight edges per read

Start with the [20-word projective trade](https://github.com/eliottcassidy2000/math/blob/2ac27300392d66d6e332b4d573050f64ea6768a6/research/pooled-cycle-nineteen-twenty-projective-trade.md) and puncture the marked origin (least significant bit), not the highest bit. Then each other coordinate appears ten times. Remove words 255, 39, and 216. The last two are complements; along with 255 they contribute exactly two occurrences to every coordinate and total XOR zero.

The resulting seventeen signatures are
```
0,22,27,74,85,97,108,114,142,145,169,180,195,61,186,205,230
```
They have pairwise Hamming distance at least three, XOR zero, and eight distinct coordinate supports each of cardinality eight. Thus consecutive prefix XOR gives the required fixed cuts on a 17-cycle: against one wrong reply, they distinguish zero marked edges from any two.

Eight reads are necessary by the radius-one packing bound (seven bits permit at most 16 signatures). The eight-edge support is a proved construction; optimality concerns the number of reads, not their support.

```js
const A=[0,22,27,74,85,97,108,114,142,145,169,180,195,61,186,205,230];
const pc=x=>x?1+pc(x&(x-1)):0;
const cols=[...Array(8).keys()].map(j=>A.map(x=>x>>j&1).join(""));
if(new Set(cols).size!==8||cols.some(c=>pc(parseInt(c,2))!==8)||
A.some((a,i)=>A.slice(i+1).some(b=>pc(a^b)<3)))throw Error("bad cut bank");
```
