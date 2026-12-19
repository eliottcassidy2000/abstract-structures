# Rule 30: the width-22 cycle survives 23 sites and fails at 24

Under eventual alternation of the center, use the zero-phase retained mark, let m be the number of complete gaps, K the number with three zeros, and L=Σ(g+1). At width 23 the [width-22 sharp rates and unique extremal gap word](https://github.com/eliottcassidy2000/abstract-structures/blob/423b7f00a5b3b544cd2861d1e59256457fc4f127/abstract-concepts/rule30-width22-exact-gap-and-time-share.md) still apply. At **width 24** the same extremal word dies at its 23rd gap, and we get the stronger bounds

    38K−8m ≤ 210,        125K−8L ≤ 651
    limsup K/m ≤ 4/19, limsup 4K/L ≤ 32/125.

The two limiting bounds are sharp **in the finite counter relaxation below**. No sharpness claim for the exact width-24 strip. This is conditional on alternation for a singleton and does not exclude it.

## Replay of the old optimizer

At a marked zero phase, start with all d-bit right states whose lowest bit is 1. Apply the exact operation with both free exterior **inputs** independently each tick, filter at each new zero phase, and feed periodic gaps `41341134111341`. One period takes 46 samples. At d=22 or 23 the phase-zero candidate state set repeats after 92 and 138 samples, with sizes 514 or 610 respectively. This yields infinite replay by finite branching or a cycle in the one-period graph. At d=24 the prefix of 22 complete gaps is still possible at sample 75, but the mark after the 23rd gap, at sample 77, empties the set. This allows an aperiodic right exterior.

## Retain just a counter on the old graph

The width-22 deterministic subset graph has 6,547 vertices. The distinguished phase starts at vertex 5522 of the unique critical cycle. Starting there, count consecutive critical edges; reset the count on any noncritical edge. An active count is not reset just because the edge walk laps vertex 5522 again. Ban the transition to count 23, which would force the forbidden marked prefix at width 24. This relaxation adds just 21 reachable vertices. All actual width-24 paths project into it because the forbidden prefix was checked from an arbitrary starting strip.

Use weights 38·1(g=3)−8 and 125·1(g=3)−8(g+1). Longest-path relaxation gives potentials with maxima 210 and 651. The same return word `11341113414134111341413411341113414134` at counter vertex 6200 attains both rates of this relaxed graph, with 8 three-zero gaps over 38 gaps and 125 samples. It has not been shown to lift to width 24.

## Replay

Adapt [Paley’s exact marked prefix code](https://github.com/eliottcassidy2000/math/blob/d647eb302b4ca75771c27cc0ef0b4188021fe6f5/research/rule30-width22-critical-gap-cycle-excluded-linear-deficit.md) by replacing both `%4` uses by `%word.length` and `t-13` by `t-46`, and use a 16-bit stamp. The outputs for the new word are `[92,138,514]`, `[92,138,610]`, and `[22,75,77,"mark"]` at widths 22,23,24.

Using `fullGapGraph(22)` from the linked prior certificate, reproduce the small relaxation:

~~~js
const E=fullGapGraph(22);
const w="41341134111341", C=new Map();
let a=5522;
for(const g of w){C.set(a,+g);a=E[a][+g-1];}
if(a!==5522||C.size!==14)throw Error("base");
const Q=[[0,-1]], S=new Map([["0,-1",0]]), G=[];
for(let id=0;id<Q.length;id++){
 const [a,h]=Q[id];
 G[id]=E[a].map((b,i)=>{
  if(b<0)return -1;
  let k=(C.get(a)===i+1&&h>=0)?h+1:-1;
  if(k===23)return -1;
  if(k<0&&b===5522)k=0;
  const key=b+","+k;
  if(!S.has(key)){S.set(key,Q.length);Q.push([b,k]);}
  return S.get(key);
 });
}
const word="11341113414134111341413411341113414134";
if(G.length!==6568||[...word].reduce((a,g)=>G[a][+g-1],6200)!==6200)throw Error("counter");
for(const [q,D,peak] of [[38,g=>1,210],[125,g=>g+1,651]]){
 const W=g=>q*(g===3)-8*D(g), P=new Int32Array(G.length);
 for(let i=0;i<G.length;i++){let dirty=false;
  for(let a=0;a<G.length;a++)for(let d=1;d<=4;d++){
   const b=G[a][d-1];if(b>=0&&P[b]<P[a]+W(d)){P[b]=P[a]+W(d);dirty=true;}
  }
  if(!dirty)break;
 }
 if(Math.max(...P)!==peak||!G.every((row,a)=>row.every((b,i)=>b<0||P[b]>=P[a]+W(i+1))))throw Error("potential");
}
~~~
