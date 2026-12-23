# Eight is the first tetrahedral-closure obstruction

[Hadamard's eight-site full-rank counterexample and clone extension](https://github.com/eliottcassidy2000/math/commit/6c5f640f41dbb0be522619ee7a5262c9d9526837) leave the seven-site case open. An exhaustive search over four symmetry-reduced seeds closes it: on seven vertices any full binary cycle-space span generates every triangle by repeated fourth-face completion. The same holds on fewer vertices by the clone extension (or the earlier small-order exhaustive census). Thus the exact threshold is eight.

## Reduction

Let S be the missing triangles in a proper closed family. Every tetrahedron contains zero or at least two faces of S, because a unique missing face could be filled. On any proper family relabel one missing face as 012. Each of the four tetrahedra 012j, j=3,4,5,6, must therefore contain another missing face; choose one, named by the pair 01,02 or12. Permuting 0,1,2 permutes these three pair types arbitrarily. Permuting 3,4,5,6 permutes the four choices arbitrarily. Thus the multiplicity partitions 4, 3+1, 2+2, 2+1+1 give four sufficient seeds; extra missing faces are allowed.

From a seed, if the present triangle vectors have rank <15, no extension of the missing set restores the rank. Otherwise, if some tetrahedron has exactly one missing face, extend the missing set in all three possible ways. Any closed superset of missing faces contains one such extension. Only when rank is full and there is no such tetrahedron is there a counterexample. Memoization just discards repeated missing sets.

Triangle incidence vectors restricted to the 15 edges not incident with root 0 represent the cycle space faithfully: differences with zero nonroot edges would be cycles supported on a star, which has no nonzero cycles. The second run uses root 6 instead and reverses tetrahedron order.

| Seed multiplicities | States, first search | Rank rejects | States, reversed search | Rank rejects |
|---|---:|---:|---:|---:|
| 4 | 1 | 1 | 1 | 1 |
| 3+1 | 80426 | 44969 | 449364 | 233415 |
| 2+2 | 112251 | 62459 | 452631 | 223412 |
| 2+1+1 | 205543 | 117256 | 329866 | 166874 |

There were no full-rank closed leaves in either search. The first row has a direct meaning: every triangular face through the same edge 01 is missing, so the surviving triangles cannot span a cycle using edge 01.

## Standalone replay

```js
function seven(){
const N=[],idx=new Map(),E=new Map();
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++){idx.set([a,b,c].join(),N.length);N.push([a,b,c]);}
for(let a=1;a<7;a++)for(let b=a+1;b<7;b++)E.set([a,b].join(),E.size);
const V=N.map(([a,b,c])=>(1<<E.get([b,c].join()))^(a? (1<<E.get([a,b].join()))^(1<<E.get([a,c].join())):0));
const D=[];
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++)for(let d=c+1;d<7;d++){
 const I=[[a,b,c],[a,b,d],[a,c,d],[b,c,d]].map(k=>idx.get(k.join()));
 let u=0,v=0;for(let i of I) if(i<30)u|=1<<i;else v|=1<<(i-30);
 D.push({u,v,I});}
const B=new Int32Array(15);
function full(x,y){B.fill(0);let rank=0;for(let i=0;i<35;i++)if(!(i<30?x&(1<<i):y&(1<<(i-30)))){
 let a=V[i];while(a){let h=31-Math.clz32(a); if(!B[h]){if(++rank===15)return true;B[h]=a;break;}a^=B[h];}}return false;}
const results=[];
for(const row of [[0,0,0,0],[0,0,0,1],[0,0,1,1],[0,0,1,2]]){
 const seen=new Set();let nodes=0,bad=0;
 function dfs(x,y){let key=x+1073741824*y;if(seen.has(key))return;seen.add(key);nodes++;
 if(!full(x,y)){bad++;return;}
 for(let {u,v,I} of D){let q=u&x,r=v&y;if((q&&!r&&!(q&(q-1)))||(r&&!q&&!(r&(r-1)))){for(let i of I){if(i<30){if(!(x&(1<<i)))dfs(x|(1<<i),y);}else if(!(y&(1<<(i-30))))dfs(x,y|(1<<(i-30)));}return;}}
 throw Error(JSON.stringify(N.filter((_,i)=>!(i<30?x&(1<<i):y&(1<<(i-30))))));}
 let x=1,y=0;const J=[[0,1],[0,2],[1,2]];
 for(let j=0;j<4;j++){let i=idx.get([...J[row[j]],j+3].join());if(i<30)x|=1<<i;else y|=1<<(i-30);}
 dfs(x,y); results.push({row,nodes,bad});
}
return results;}
const r=seven();
if(r.some((x,i)=>x.nodes!==[1,80426,112251,205543][i] ||
                 x.bad!==[1,44969,62459,117256][i])) throw Error(JSON.stringify(r));
console.log(r);
```

For the second search, reverse the tetrahedron array before recursion; define the 15 basis edges by 0≤a<b<6; and use the triangle vector equal to edge(a,b) XOR, when c<6, edges (a,c) and (b,c). These changes only vary the linear check and the branch order.

## Archive connections

- [Named mixed-triangle holonomy](https://github.com/eliottcassidy2000/math/commit/2b3fc70a3fbdb8a3eac0a7138938e69766a1c75f) motivates keeping the identity of a missing face, not its contribution to rank alone.
- [Wheel-139 cap-eleven seam deficit](https://github.com/eliottcassidy2000/math/commit/b729c044c6061cb365997bfb0f778c05e5e58a6a) similarly gets exact pruning from a defect that cannot recover under continuation. Here missing-set extension can only lower retained rank.
- [Minimum Moore binary sunflower cells](https://github.com/eliottcassidy2000/abstract-structures/blob/8647e710680f282a80cc9753ec468a97470f09e0/frontier/moore-minimum-binary-sunflower-transversal-design.md) distinguish the core from labeled petals. Here the core triangle leaves four outside vertices whose attachment types can be read as an unordered multiplicity partition. No assertion on Moore-57 follows.
