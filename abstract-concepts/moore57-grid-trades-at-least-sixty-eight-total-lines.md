# A Moore-57 trade changes at least 68 lines in total

**Conditional:** compare two valid completions of a fixed labelled edge-rooted grid; this does not prove or disprove the graph's existence.

Let R and C count affected rows and columns. Suppose R≤C. If every changed cell loses R−1 neighbors, then all its original neighbors inside the affected-row slab are changed (the edges to them are lost). Thus there is no slab edge between changed and unchanged cells. The slab is connected: R≥30 by the [30-line theorem](https://github.com/eliottcassidy2000/math/blob/71a685cbeaf13afac3735a4b643bb2c26000e490/research/moore57-grid-trades-at-least-thirty-lines.md); every component, by regularity and girth five, has at least 1+(R−1)² cells, and 2[1+(R−1)²]>56R for R≥30. So **if C<56, at least one changed cell must lose at most R−2 neighbors**. The [30-row saturation result](https://github.com/eliottcassidy2000/abstract-structures/blob/03089ad0fd5d31e799254a5c7e15bf6718555ee0/abstract-concepts/moore57-thirty-line-trade-fills-the-transverse-axis.md) is stronger at R=30 and rules out any C<56 there.

Apply the [static rectangle inequality](https://github.com/eliottcassidy2000/math/blob/45bae9aa8b73c12f36a19f2a11ed07ddae077ab3/research/ramanujan_moore57_grid_trade_static_rectangle_bound.md) to that specific changed cell, rather than choosing the largest allowed number of lost neighbors. For R=31,32,33, respectively, this gives C≥45,39,36. Hence R+C≥68, and the only possible equality pair is (34,34). There is no claim that this pair is realizable.

```js
const minima=[];
for(let R=31;R<=34;R++){
  let x=56-R;
  for(let C=R;C<56;C++){
    let y=56-C;
    if(Array.from({length:2*R-59},(_,i)=>x+2+i).some(s=>
      s*Math.max(0,x+y+2-s)+Math.max(0,x+y+s-55,x+y+3-R)<=x*y)){
      minima.push(C);break;
    }
  }
}
if(minima.join()!=="45,39,36,34") throw Error(minima);
```
