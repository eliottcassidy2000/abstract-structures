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


## Follow-up: three more forbidden prefixes improve both bounds

The counter-model optimizer above does not lift. Its repeated 38-gap word passes every phase at width 23 (the repeating reachable set has size 490), but at width 24 the 23rd complete gap fails at zero-phase sample 74, after 22 complete gaps at sample 70. This is a different word from the original 14-gap optimizer; its first forbidden prefix begins `11341113414134111341413`.

Add a prefix-matching automaton to ban that word **anywhere**, not just in a particular graph state. The relaxation then has 6,599 states and admits extremizers `4141341113` (gap share 1/5) and `111341411134113411134141341134` (elapsed share 1/4). Both particular extremizers fail at width 24: their 25th gaps fail respectively at samples 84 and 78, the preceding marks being at 80 and 74. Thus ban the first 25 letters of each repeated word as well. The resulting 6,648-state relaxation gives

    5K−m ≤ 28,       129K−8L ≤ 679,
    limsup K/m ≤ 1/5, limsup 4K/L ≤ 32/129.

These are sharp in this **relaxation** (new witnesses below), not purported to be sharp in the exact width-24 strip. The same method can alternate between a short exact replay and a cheap potential update without enumerating the full width-24 subset graph.

~~~js
// Append to the first counter construction. Prefix tracker always keeps
// the longest suffix that is a prefix of the forbidden word.
let H=G;
function forbid(E,w){
 const D=Array.from({length:w.length},(_,i)=>[1,2,3,4].map(g=>{
  const x=w.slice(0,i)+g;
  for(let j=Math.min(w.length,x.length);j>=0;j--)
   if(x.endsWith(w.slice(0,j)))return j;
 }));
 const Q=[[0,0]], S=new Map([["0,0",0]]), B=[];
 for(let k=0;k<Q.length;k++){
  const [a,i]=Q[k];
  B[k]=E[a].map((b,g)=>{
   const j=D[i][g];if(b<0||j===w.length)return -1;
   const key=b+","+j;if(!S.has(key)){S.set(key,Q.length);Q.push([b,j]);}
   return S.get(key);
  });
 }
 return B;
}
const checks=[
 ["11341113414134111341413",6599],
 ["4141341113414134111341413",6620],
 ["1113414111341134111341413",6648],
];
for(const [w,n] of checks){H=forbid(H,w);if(H.length!==n)throw Error("prefix graph");}
for(const [q,p,D,peak,v,w] of [
 [30,6,g=>1,168,6263,"113411342441413411341113414134"],
 [129,8,g=>g+1,679,4656,"3414134113411134141341134111341411134111"],
]){
 const W=g=>q*(g===3)-p*D(g), P=new Int32Array(H.length);
 if([...w].reduce((a,g)=>H[a][+g-1],v)!==v||[...w].reduce((s,g)=>s+W(+g),0)!==0)throw Error("cycle");
 for(let i=0;i<H.length;i++){let dirty=false;
  for(let a=0;a<H.length;a++)for(let g=1;g<=4;g++){
   const b=H[a][g-1];if(b>=0&&P[b]<P[a]+W(g)){P[b]=P[a]+W(g);dirty=true;}
  }
  if(!dirty)break;
 }
 if(Math.max(...P)!==peak||!H.every((row,a)=>row.every((b,i)=>b<0||P[b]>=P[a]+W(i+1))))throw Error("potential");
}
~~~
