# Cap-seven guard seam: factorization and verified replay

In [Exact seam of the cap-seven guard reconfiguration graph](https://github.com/eliottcassidy2000/abstract-structures/blob/41a4ed25d1027fcbecf6a6b0cd4175c16f2aeb8e/abstract-concepts/gilbreath-cap-seven-guard-reconfiguration-exact-seam.md), the eight-vertex component is a square with **three leaves incident to one corner and one leaf incident to its neighboring corner**. The latter attachment is a single edge, not a length-two path attached at that neighboring corner. No census or cut number changes.

Deleting the first corner from that component leaves a four-vertex path and three isolated vertices. Any minimum vertex cover of the original component uses that corner, since otherwise it must include all three leaves and both neighboring square vertices. The path has three minimum covers, each of size two. The second square component has one leaf and has a unique two-vertex cover. The two independent single-edge components each have two covers. Thus the minimum size is 3+2+1+1=7, with 3·1·2·2=12 choices.

The original replay compared two orders of the same frozen-pair set. This replay normalizes both orders before comparing. As in the original, use the phase-census arrays Z and H and its function run.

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
   JSON.stringify(freeze.sort())!==JSON.stringify([[7,11],[7,17],[7,23],[13,23],[11,31],[17,31],[23,31]].sort()))throw Error('frozen pairs');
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
