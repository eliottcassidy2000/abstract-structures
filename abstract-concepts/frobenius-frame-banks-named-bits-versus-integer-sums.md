# Frobenius frame banks: named bits versus integer sums

**Carrier and operation.** At period 37, a quadrilateral has four colored signs in each chosen sheet gauge. Changing vertex sheet names adds a binary cut to the signs, leaving the XOR around each cycle unchanged. Frobenius transports the gauges and doubles the colors. Its unique two-frame orbit locates unordered quadrilaterals, with or without naming the frames. References: [transport of the perfect gauges](https://github.com/eliottcassidy2000/math/blob/f8b687fee1c2a6eb9227db07d3303b773c71391e/research/heraclitus-period37-quadrilateral-sheet-gauge-location.md#frobenius-exchanges-the-two-perfect-bag-gauges), [ternary compression](https://github.com/eliottcassidy2000/math/blob/72a61804f39c7948487c02493c5d5d730c1a40e3/research/gilbreath-period37-frobenius-unordered-ternary-frame.md), [named fault budget and field replay](https://github.com/eliottcassidy2000/math/blob/027f8d80a1eece1209fa3e5897ac643bc93842a2/research/ramanujan-gilbreath-period37-optimal-sign-fault-frames.md).

**Preserved data and loss.** For a named bank the correct metric for wrong sign bits is Hamming. Three frames are necessary and sufficient for one wrong bit; six if the set of frames must be Frobenius-invariant. For anonymous frames record the integer count of ones at each color. A single underlying wrong sign moves this report by one in integer L1 (not one arbitrary ternary-symbol substitution). Under this compression the two perfect frames have minimum distance 2, and the *same* six-frame orbit giving named distance 10 also drops to 2. But another six-frame orbit, with least normalized mask **21183** or **21746**, has compressed minimum distance **4**, so still corrects a single underlying wrong sign. Six is sharp for anonymous invariant whole-frame banks as well. The two different optimal frame selections illustrate why preserving clean location is not enough to preserve fault distance.

**Exact check.** Use B and F from the [named frame replay](https://github.com/eliottcassidy2000/math/blob/027f8d80a1eece1209fa3e5897ac643bc93842a2/research/ramanujan-gilbreath-period37-optimal-sign-fault-frames.md). For each of the five six-orbits, compute integer L1 between the four column sums in every two-candidate fiber. For increasing least normalized masks 21183, 21235, 21694, 21746, 29726 the minima are 4, 2, 2, 4, 2. The enumeration and distance loop are:

```js
const visited=new Set(), out=[];
for(let g=0;g<1<<17;g++)if(!visited.has(g)){
  const A=[];let h=g;
  do{A.push(h);visited.add(h);h=F(h);}while(h!==g);
  if(A.length>6)continue;
  let best=Infinity;
  for(const [,fiber] of B)if(fiber.length===2){
    const counts=fiber.map(row=>row.map(([_,m,y])=>
        A.reduce((s,a)=>s+(pc[m&a]^y),0)));
    const dist=counts[0].reduce((s,x,i)=>s+Math.abs(x-counts[1][i]),0);
    best=Math.min(best,dist);
  }
  out.push([g,A.length,best]);
}
if(JSON.stringify(out)!==JSON.stringify([[21183,6,4],[21235,6,2],
 [21694,6,2],[21746,6,4],[29726,6,2],[70844,2,2]]))throw Error("sum metric");
```

**Neighbor and limit.** [Binary erasure versus weighted seam](absolute-difference-seam-direction-versus-binary-erasure.md) similarly distinguishes signed or binary transport from the height retained by an integer read. The reusable proof move is to recalculate distance *after* folding the reports, under the image of the physical fault model. A sheet-name slip changes multiple bits coherently, and a prime gap changes heights rather than names: this finite computation establishes neither a slip decoder nor a Gilbreath bound.
