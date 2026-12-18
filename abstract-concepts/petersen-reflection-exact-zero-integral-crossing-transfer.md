# Exact zero transfer in a straight integral Petersen drawing

The [length-weighted crossing experiment](https://github.com/eliottcassidy2000/abstract-structures/blob/af31d612029bdcc3b5ad5eb1e8417f81143ca04e/abstract-concepts/petersen-geometric-crossing-transfer-sign-change.md) gave a real zero by continuity and integral drawings arbitrarily near zero. In the same labeled two-crossing *scheme*, there is an exact zero with integer vertex/crossing coordinates and all split segment lengths integral. The construction does not require the particular order type of the two sign witnesses.

## Reflection forces the zero

Use the outer pentagon 0…4 and inner pentagram 5…9. The involution (0 4)(1 9)(2 7)(3 5) fixes 6 and 8. The following coordinates realize it by reflection in x=0:

```
[[-6,7],[-18,19],[-20,-10],[4,-8],[6,7],[-4,-8],[0,8],[20,-10],[0,-7],[18,19]]
```

The only crossings are (5,7) with (2,3) at (0,−25/3), and (6,8) with (4,0) at (0,7). On the network in which each strand has its own crossing vertex, reflection exchanges the two strands of the first mark and fixes each strand of the second mark separately. It preserves Euclidean lengths, hence commutes with the Laplacian. The first signed injection is odd under reflection; the second voltage read is even. Thus the read of the first injection at the second mark is exactly zero. Both diagonal energies are positive; this is a genuine two-switch drawing.

## Keeping the reflection while paying the lengths

Choose rational free vertices 0,1,2,3 in that order, arbitrarily close to the displayed values; their partners are their reflections. For this ordering the only length constraints when choosing each point are:
- 0: none;
- 1: its distance to 0;
- 2: its distance to 1;
- 3: its distances to 2 and the reflection of 0.

Use [Corvaja–Turchet–Zannier's rational distance density theorem](https://link.springer.com/article/10.1007/s10711-025-01019-0), padding the list to three noncollinear rational centers. The solution has rational coordinates, by subtraction of squared distances. The edges within reflected pairs are horizontal and automatically rational.

Now choose vertex 6 on the mirror paying its distance to vertex 1, and vertex 8 on the mirror paying its distance to vertex 3. With (x,Y) the off-axis point, take the axis ordinate Y+(u−x²/u)/2, for any positive rational u. Its distance is (u+x²/u)/2, and the ordinates are dense since the parameter function maps the positive reals continuously and increasingly onto all real ordinates. Each axis vertex automatically pays its distance to the other axis vertex. This accounts for all fifteen edges, including their reflected partners.

The two crossings and absence of unintended incidences persist in a small neighborhood within the reflection family. All crossing coordinates and intersection parameters are now rational, so the original rational lengths give rational split lengths. Scale the whole configuration once to make all lengths and coordinates integers without disturbing the zero.

## Exact crossing replay

```js
const E=[[0,1],[5,7],[0,5],[1,2],[6,8],[1,6],[2,3],[7,9],[2,7],[3,4],[8,5],[3,8],[4,0],[9,6],[4,9]], P=[[-6,7],[-18,19],[-20,-10],[4,-8],[6,7],[-4,-8],[0,8],[20,-10],[0,-7],[18,19]], a=[4,9,7,5,0,3,6,2,8,1];
const k=(i,j)=>[i,j].sort((x,y)=>x-y).join(",");
const es=new Set(E.map(e=>k(...e)));
if(E.some(([i,j])=>!es.has(k(a[i],a[j])))||P.some(([x,y],i)=>P[a[i]][0]!==-x||P[a[i]][1]!==y)||
 new Set(P.map(p=>p.join(","))).size!==10)throw Error("reflection");
const o=(i,j,k)=>{const [x,y]=P[i],[u,v]=P[j],[r,s]=P[k];return (u-x)*(s-y)-(v-y)*(r-x);};
const C=[];
for(let i=0;i<E.length;i++){
 const [a,b]=E[i];
 if(P.some((_,c)=>c!==a&&c!==b&&!o(a,b,c)))throw Error("collinear edge incidence");
 for(let j=i+1;j<E.length;j++){
  const [c,d]=E[j];
  if(o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0)C.push([i,j]);
 }
}
if(JSON.stringify(C)!=="[[1,6],[4,12]]")throw Error("crossing set");
```

Archive parallels: [Burnside hypergraph enumeration](https://github.com/eliottcassidy2000/math/blob/dc29df04e3e5993ca0493e041e1c65d89a67c530/04-computation/k_uniform_hypergraph_enum.py) isolates actual fixed data and orbit mates; the [lonely-runner private-pivot ledger](https://github.com/eliottcassidy2000/math/blob/70e7729f4082c794a282d2169e4a73c8bcee1c48/07-reflections/lrc-obligation-hypergraph-private-pivots-s574.md) motivates ordering by which constraints are still unpaid; [the marked triangle gluing example](https://github.com/eliottcassidy2000/math/blob/51fc614b025566270b326ea791aa457fe6cd8154/research/absolute-shtuka-marked-triangle-cech-defect-frobenius-price.md) is a contrasting reminder that real cancellation does not imply integral realizability. Here the axis parametrization and equivariant rational placement supply the missing arithmetic step; this is not a result about absolute shtukas or Pollock summands.
