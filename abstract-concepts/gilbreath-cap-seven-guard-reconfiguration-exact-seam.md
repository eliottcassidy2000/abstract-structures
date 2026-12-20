# Exact seam of the cap-seven guard reconfiguration graph

Take the 96 admissible CRT guards through 37 of word `765154515673`. [Erdős's threshold](https://github.com/eliottcassidy2000/math/blob/fcc1e08dc5f576702700743c2564fcac08451d82/research/erdos-gilbreath-cap-seven-guard-reconfiguration.md) gives two guard families of sizes 9 and 87 when moves cost at most three prime-residue changes, joined when four are allowed. This note computes the seam specifically between those two families; it is not a statement about arbitrary global vertex cuts.

**Seam.** There are 15 crossing moves, incident to 7 of the 9 small-side phases and 10 of the 87 large-side phases. Their six prime-support types (with multiplicity) are:
```
{"11,17,19,23":3,"7,13,31,37":4,"11,17,23,37":1,"7,13,19,31":4,"7,19,23,31":2,"11,17,23,29":1}
```
No one prime is changed by every crossing move. Freezing any of these seven pairs kills every crossing move: `[[7,11],[7,17],[7,23],[13,23],[11,31],[17,31],[23,31]]`. Two frozen primes are optimal. This follows by intersecting supports for the one-prime claim and checking the seven two-element transversals of the displayed six supports. In particular the prime 37 need not move at the seam despite being the least cutoff supporting a guard.

**Deleting phases.** The smallest number of phases whose deletion kills all crossing moves is seven, with exactly twelve minimum sets. The crossing graph is the disjoint union of two isolated edges, a four-cycle with three leaves at one of its vertices and a path of length two attached at a neighbor of that vertex, and a four-cycle with one leaf. The two isolated edges each contribute a choice of endpoint. In the larger component the vertex with three attached leaves is forced in a minimum cover; after choosing it the remaining choices give three minimum covers of size two. The single-leaf square forces its degree-three vertex then the opposite vertex. A matching of seven disjoint crossing edges proves the lower bound, and all seven small-family seam endpoints give a matching-size cover.

**Replay.** Generate the ordered 96 vectors by running the definition of `run` from [the phase census](https://github.com/eliottcassidy2000/abstract-structures/blob/2f84f24555ed03acfa5c8fdf9a51e86740922dff/abstract-concepts/gilbreath-cap-seven-guard-37-exact-phase-census.md) with its arrays Z and H. Then append this block. All comparisons are between valid guards, not starts that pass the marked-primality test.

```js
const D=run(Z,H).guard, Q=[2,3,5,7,11,13,17,19,23,29,31,37];
const root=D.map((_,i)=>i), f=i=>root[i]===i?i:(root[i]=f(root[i]));
const E=[];
for(let i=0;i<D.length;i++)for(let j=0;j<i;j++){
 let d=Q.filter((_,k)=>D[i][k]!==D[j][k]);
 if(d.length<=3)root[f(i)]=f(j);
 if(d.length===4)E.push([j,i,d]);
}
const X=E.filter(([i,j])=>f(i)!==f(j));
if(X.length!==15)throw Error('edges');
const freeze=[];
for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)
 if(X.every(([,,d])=>d.includes(Q[i])||d.includes(Q[j])))freeze.push([Q[i],Q[j]]);
if(X.some(([,,d])=>d.length!==4)||Q.some(q=>X.every(([,,d])=>d.includes(q)))||
   JSON.stringify(freeze)!=="[[7,11],[7,17],[7,23],[13,23],[11,31],[17,31],[23,31]]")throw Error('frozen pairs');
const nodes=[...new Set(X.flatMap(x=>x.slice(0,2)))], index=new Map(nodes.map((v,i)=>[v,i]));
const rows=X.map(([i,j])=>1<<index.get(i)|1<<index.get(j));
let best=99, count=0;
for(let m=0;m<1<<nodes.length;m++){
 const k=m.toString(2).replace(/0/g,'').length;
 if(k>best||rows.some(e=>!(e&m)))continue;
 if(k<best){best=k;count=0;}count++;
}
if(nodes.length!==17||best!==7||count!==12)throw Error('minimum guard deletion');
const witness=[[67,56],[68,51],[69,55],[72,43],[73,31],[74,53],[75,42]];
if(new Set(witness.flat()).size!==14||witness.some(([i,j])=>!X.some(([k,l])=>Math.min(i,j)===k&&Math.max(i,j)===l)))throw Error('matching');
console.log({crossing:X.length,freeze,best,count,witness});
```

## Three archive transfers
- [Full versus fixed-Hamilton-path tilings](https://github.com/eliottcassidy2000/math/blob/15a6ad91ccbc8fce29e18794bc7e8598a545d1df/07-reflections/full-vs-fixed-hp-tiling-duality.md): fixing named coordinates is stronger than passing to an unlabeled quotient. Here freezing two primes kills the seam even though the quotient of the two families has an edge.
- [Cubic Tutte barriers](https://github.com/eliottcassidy2000/math/blob/13e09d2139b4545eaf11013c62bf1cf6c6637a2c/research/erdos600_cubic_sharp_claws_tutte_barrier_localization_20261214.md): an extremal matching exposes forced vertices rather than just the deficit. On this smaller bipartite seam, the attached leaves force specific endpoints in every minimum deletion.
- [Nonunit-pivot frieze precision](https://github.com/eliottcassidy2000/math/blob/869f2eb84f7be4291644a0b4a6bf7bbdbdd78978/research/frieze-nonunit-pivot-exact-precision-loss.md): dropping named gauge information can identify inequivalent states. Here retaining the four changed prime labels per edge distinguishes the six support types; an unlabeled edge census cannot answer which frozen pairs suffice.
