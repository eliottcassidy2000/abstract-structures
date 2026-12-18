# A single cheapest marked Collatz itinerary, but different seed capacities

This extends the [marked multiband halving compiler](https://github.com/eliottcassidy2000/math/blob/07ee0f9dd0d2168a3dcc6de84f00ad740ada97e8/research/collatz-marked-multiband-mechanical-halving-compiler.md). Its hypotheses apply: fixed finite band word and sufficiently large m. The conclusions concern local trajectories, not cycles or adjacency in a cycle.

## Width: no Pareto tradeoff

For fixed bands b_0,…,b_L, write
`H_q(θ)=b_(L−q)−b_L+ceil(q log₂3−θ)`.
Each H_q is nonincreasing with θ, including when restricted to the possibly disconnected set of phases with legal positive increments. The primitive gap at time j is `2·3^j·2^H_(L−j)`, hence every coordinate decreases weakly. The last nonempty admissible open phase interval therefore gives one common minimizing halving word for every band, every positive weighted width sum, and the input residue spacing. Across any distinct admissible intervals the entire vector is distinct, since a threshold changes H_q somewhere and H_0 is fixed. Some individual bands may tie. The source's realization theorem provides actual odd pairs achieving the vector at sufficiently large m. This does not show that different marked words can take their minima on a common cycle.

## Capacity: the cheaper word need not supply more seeds

Take three moves with all four sites in [m,2m). For chronological halving word (1,2,1) the primitive gap vector is (32,48,36,54), width 170. The seed interval, after division by m and up to O(1/m) endpoints, is [1,32/27). The initial odd cylinder has spacing 32, so there are (5/864)m+O(1) valid seeds. For (2,1,2) the vector is (64,48,72,54), width 238, but the seed interval is [4/3,16/9), with spacing 64. This gives m/144+O(1), asymptotically 6/5 as many seeds as the cheaper word. These intervals come from bounding all four affine prefix values between m and 2m; the constant terms shift unscaled endpoints by O(1). In general seed density needs interval length divided by spacing: smaller spacing alone cannot determine it.

At m=200001 the counts are exactly 1157 and 1389. An integer replay:
```js
const M=200001n,C=new Map();
for(let x=M;x<2n*M;x+=2n){
 let y=x; const word=[];
 for(let j=0;j<3;j++){
  y=3n*y+1n;let a=0;
  while(y%2n===0n){y/=2n;a++}
  if(y<M||y>=2n*M)break;
  word.push(a);
 }
 if(word.length===3){const k=word.join("");C.set(k,(C.get(k)??0)+1)}
}
if(C.get("121")!==1157||C.get("212")!==1389)throw Error("count");
```

**Retain two ledgers.** Collapse a fixed band's width optimization to the last legal phase, but keep all occupied residue windows for population counting. This is the extra datum that a minimum-width summary forgets.
