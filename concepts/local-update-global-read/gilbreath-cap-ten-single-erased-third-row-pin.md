# One missing read in the cap-ten third-row inverse fiber

Extend [the full third-row certificate](https://github.com/eliottcassidy2000/math/blob/d544edc6d4e70baf7eaf049e96fd24b5d71ae49d/research/littlewood-gilbreath-row-three-inverse-wheel-seven.md) by erasing one coordinate of D³(a), where a denotes positive half-gaps at most 5 and D is successive absolute difference. Exactly 3 of the 43 coordinates are essential on the 7-wheel, with positions counted from one:

| Erased position | admissible tapes | spans of extra tapes | Extra tapes after wheel through 47 |
|---:|---:|---|---:|
| 4 | 4 | 304,304 | 0 |
| 11 | 3 | 292 | 0 |
| 43 | 6 | 288,288,306,306 | 2 |

All other single erasures preserve the original two-tape fiber. In position 43 the two surviving extras have span 288 and pass every prime wheel: a prime above 47 cannot have every residue hit by the 47 marked offsets. They are nevertheless only admissible offset patterns, not proved consecutive-prime tapes. If span 292 is trusted, the wheel through 11 repairs any single erasure. With span erased as well, the last read cannot be replaced by any ordinary wheel.

The exact replay scans the same prefix tree as the full-read certificate, allowing one chosen comparison to be omitted. The local stencil uses four consecutive letters and does not assume any downstream signs. The nonempty survivors contrast with the [root-75 norm observer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/pollock-local-vs-global/root-75-shell-all-planar-moves-frozen.md): a coarse observer can collapse points, but the selection of an exact retained mark can determine whether a concrete fiber reopens.

```js
const offsets=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292];
const D=a=>a.slice(1).map((v,i)=>Math.abs(v-a[i]));
const D3=a=>D(D(D(a)));
const W=D3(offsets.slice(1).map((v,i)=>(v-offsets[i])/2));
const P=[3,5,7], big=[11,13,17,19,23,29,31,37,41,43,47];
function run(erase) {
 const found=[];
 function walk(g,pos,m){
   if(g.length===46){found.push(pos.slice());return;}
   for(let a=1;a<=5;a++){
      if(g.length>=3&&g.length-3!==erase&&D3([...g.slice(-3),a])[0]!==W[g.length-3])continue;
      const x=pos.at(-1)+2*a, M=m.map((y,i)=>y | 1<<(x%P[i]));
      if(M.some((v,i)=>v===(1<<P[i])-1))continue;
      g.push(a);pos.push(x);walk(g,pos,M);pos.pop();g.pop();
   }
 }
 walk([],[0],[1,1,1]);return found;
}
const pass=(p,A)=>new Set(A.map(x=>x%p)).size<p;
const reference=run(-1).map(A=>A.join()).sort();
if(reference.length!==2)throw Error('reference');
let exceptions=[];
for(let j=0;j<W.length;j++){
 const a=run(j), ext=a.filter(A=>!reference.includes(A.join()));
 if(ext.length)exceptions.push([j+1,a.length,ext.filter(A=>big.every(p=>pass(p,A))).length]);
 const repaired=a.filter(A=>A.at(-1)===292&&pass(11,A)).map(A=>A.join()).sort();
 if(repaired.join(';')!==reference.join(';'))throw Error(j);
}
if(JSON.stringify(exceptions)!=='[[4,4,0],[11,3,0],[43,6,2]]')throw Error('counts');
```

This is a finite inverse-fiber result. It does not derive the third row, guarantee prime adjacency, or prove Gilbreath.
