# Erdős #600: the prism has six insertion slots, even with exterior help

Start from Ramanujan's [six-edge, three-tip repair](https://github.com/eliottcassidy2000/each-problem/commit/3aa65f029711bcd1b279aacd72df2d0b020ddb1a), the [matching prism atlas](./book-graft-matching-prism-and-two-page-increment.md), and the [joint switch legality register](../concepts/joint-switch-legality/README.md). Instead of treating unsupported new internal edges as forbidden, first let an exterior witness supply each missing page. This tests whether six is a limitation of the original construction or of the whole nine-site interface.

## Exact counts and portable upper bound

The marked patch is the two triangles a0,a1,a2 and b0,b1,b2, the three verticals ai–bi, and the tips ci adjacent only to their own ai and bi within the patch. Every old internal edge already has its unique old page **inside** the patch. The 21 missing internal edges comprise six cross chords, twelve tip-to-rail spokes, and three tip-to-tip edges.

An exhaustive exact calculation over all 2^21 internal supports yields:

| inserted | internal pages 1–2 on every present edge | internal pages at most 2 |
|---:|---:|---:|
| 0 | 1 | 1 |
| 1 | 18 | 21 |
| 2 | 114 | 159 |
| 3 | 359 | 569 |
| 4 | 588 | 1002 |
| 5 | 456 | 756 |
| 6 | 76 | 142 |
| 7 or more | 0 | 0 |

Thus no seventh insertion among the nine sites is permitted **in any ambient one-page host containing the marked induced patch**, even if exterior witnesses are available. Any forbidden internal third page persists in the ambient graph. This is an insertion-only bound; it does not bound repairs that delete old edges or alter exterior incidences.

The 76 self-supported maximal repairs are ten orbits under S3×C2 (permute rungs, swap the two rails). Counts by (cross chord, tip spoke, tip edge) are (0,6,0):4; (1,4,1):24; (0,4,2):6; (1,2,3):42. The two orbit types of all-spoke repairs are equal directions (each rung gains one page) and opposite directions (the three rungs gain none). The 66 extra maximal supports allowed by the cap-only check each have exactly **one** internally unsupported edge.

## When exterior witnesses really help

Given a particular exterior vertex w, keep its old neighbor set N_w in the marked patch. It is independent in the old patch, because every old internal edge already has a page. When inserting an internal set J, the only new triangles meeting w are wuv for uv∈J with u,v∈N_w. Thus the increment on old crossing edge wu is exactly d_(J[N_w])(u), and the missing pages on internal edges are filled by the corresponding exterior common-neighbor counts. These tests are jointly necessary and sufficient when there are no other edits. In particular a single new spoke may have one outside witness when it has one internal page, but two spokes from one tip cannot share that outside witness: the crossing edge would gain two pages.

There is also an exact realization in **some** ambient host, not necessarily in a given one. For each internally unsupported inserted edge uv, introduce a distinct witness w attached to u and v in the old host, and give uw and vw separate private triangle tips. Since uv was absent and the new witnesses have no edges among one another, the padded old graph is one-page. Inserting J gives each added witness edge just one additional page, exactly on the corresponding uv. New internal edges that already had an internal page are unaffected. So all 142 maximizers are realizable in appropriate ambient hosts, exactly 66 needing one exterior page; the exact finite split is not a target-availability claim about #600 extremizers.

## Replay

The two modes differ only in whether they reject edges with no internal page. The orbit calculation also verifies that relabeling preserves each maximizing set.

```js
function run(requireSupport){
const E=[], id=Array.from({length:9},()=>Array(9));for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){id[i][j]=id[j][i]=E.length;E.push([i,j]);}
const old=([i,j])=>(i<3&&j<3)||(i>=3&&i<6&&j<6)||(i<6&&j<6&&j-i===3)||(j>=6&&i<6&&i%3===j-6);
const optional=E.map((e,i)=>old(e)?-1:i).filter(i=>i>=0);
const choice=Array(36).fill(0);optional.forEach((i,k)=>choice[i]=1<<k);
const triangles=[];
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++){const q=[id[i][j],id[i][k],id[j][k]];triangles.push([choice[q[0]]|choice[q[1]]|choice[q[2]],...q]);}
const counts=new Uint8Array(36), valid=Array(optional.length+1).fill(0), first={};let max=0,orb={},maxMasks=[],deficit={};
for(let m=0;m<1<<optional.length;m++){
 let pc=0, x=m;while(x){pc++;x&=x-1};counts.fill(0);let bad=false;
 for(const [mask,a,b,c] of triangles)if((mask&m)===mask){if(++counts[a]>2||++counts[b]>2||++counts[c]>2){bad=true;break;}}
 if(bad)continue;
 let deficitHere=0;for(let i=0;i<36;i++)if((choice[i]===0||(choice[i]&m))&&!counts[i])deficitHere++;if(requireSupport&&deficitHere)continue;
 if(bad)continue;valid[pc]++;if(pc>max){max=pc;orb={};maxMasks=[];deficit={};}
 if(pc===max){maxMasks.push(m);deficit[deficitHere]=(deficit[deficitHere]??0)+1;let types=[0,0,0];for(let k=0;k<optional.length;k++)if(m>>k&1){const [i,j]=E[optional[k]];types[j<6?0:i<6?1:2]++;}let key=types.join();orb[key]=(orb[key]??0)+1;if(!first[key])first[key]=optional.filter((_,k)=>m>>k&1).map(i=>E[i]);}
}
const ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],remain=new Set(maxMasks),orbits=[];
for(const m of maxMasks)if(remain.has(m)){
 const orb=new Set();for(const p of ps)for(let rev=0;rev<2;rev++){
  let z=0;const v=i=>3*(i<6?(Math.floor(i/3)^rev):2)+p[i%3];
  for(let i=0;i<optional.length;i++)if(m>>i&1){const [u,w]=E[optional[i]];z|=choice[id[v(u)][v(w)]];}
  if(!maxMasks.includes(z))throw Error("symmetry");orb.add(z);remain.delete(z);
 }
 let es=optional.filter((_,i)=>m>>i&1).map(i=>E[i]);orbits.push([es.filter(e=>e[1]<6).length,es.filter(e=>e[1]>=6&&e[0]<6).length,es.filter(e=>e[0]>=6).length,orb.size]);
}
return {max,valid,orb,orbits,deficit};
}
const a=run(true), b=run(false);
if(a.max!==6 || b.max!==6 || a.orbits.length!==10 || b.orbits.length!==16 ||
   a.valid.slice(0,7).join()!=="1,18,114,359,588,456,76" ||
   b.valid.slice(0,7).join()!=="1,21,159,569,1002,756,142" ||
   b.deficit[0]!==76 || b.deficit[1]!==66) throw Error("spectrum");
```
