# Rule 30's geometric tournament: triangle-moment filter and exact peeling through row 500

In the bare two-wing fold, row s at cone coordinate x writes the cross-arc from −a to +b, where max(a,b)=s and b−a=x. In each wing the tournament follows the signed increasing order, and the seed's central cell is not an arc. This is not the [separate source-clock tower](https://github.com/eliottcassidy2000/math/blob/dbb31b6cb145310355dc126e2c695b99e7844b1f/05-knowledge/results/rule30_intrinsic_odd_tournament_tower_eight_tiles_20261211.md), whose canonical predecessor uses deliberately marked clock vertices. The smaller bare fold has no such extra vertices.

**Exact finite result.** For every time 4≤t≤500, the only two-vertex deletion from the geometric board whose score multiset equals that of the target preceding board is the physical rim {−t,+t}. The previous checked range went through time 80. There is no degree-matching claim at times 1–3: their deletion fibers have size 3, 6, 3, respectively. All boards at times 4–500 are rigid: the time-four verification fixes the base, and an automorphism of any later board preserves the unique parent deletion set, hence fixes the two removed vertices individually via their directed arc. This gives a label-invariant peel **given the expected parent score multiset**; it is not an all-time theorem or an arbitrary-tournament recognition rule.

## The moment filter

In any n-vertex tournament let d_i be the outdegrees, W_i=Σ_{u→i}d_u, and c_{xy}=|N⁻(x)∩N⁻(y)|. Let w be the winner of the arc joining x and y. The difference in the sum of squared scores when deleting x and y is
```
d_x²+d_y² + 2(W_x+W_y−d_w) − (2n−3−d_x−d_y) − 2c_xy.
```
Indeed the degree lost at a remaining vertex is α_i=A_ix+A_iy; sum d_i α_i from the two W's, subtracting the deleted winner, and sum α_i² as sum α_i plus twice the common in-neighbor count. This score moment is equivalent to the directed-triangle census when n is known: the number of transitive triples is Σ_i binom(d_i,2).

There is also a literal matrix interpretation. Put any tournament with two transitive wings in their forward orders, and write a 1 when the left endpoint beats the right. Directed triangles are exactly the **10** pairs in a row and the **01** pairs in a column. Thus triangle count measures violation of the two opposite Ferrers monotonicities, without treating a small triangle count as an isomorphism. It is only a filter: at t=500, 33 pairs match the triangle count, but just one matches the full scores. Analogous counts at t=100,200,300,400 are 19,27,37,38.

## Exact replay

First eliminate pairs by the required common-neighbor popcount, then verify every remaining score histogram. No random isomorphism hashes are used.

```js
const pc=x=>{x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return Math.imul((x+(x>>>4))&0x0f0f0f0f,0x01010101)>>>24;};
function test(T){
 const rows=[[1]];let Dprev=[0],prev2=0,records=[];
 for(let t=1;t<=T;t++){
 const n=2*t+1,p=rows.at(-1);rows.push(Array.from({length:n},(_,k)=>(p[k-2]||0)^((p[k-1]||0)|(p[k]||0))));
 const A=Array.from({length:n},()=>new Uint8Array(n)), B=Array.from({length:n},()=>new Uint32Array((n+31)>>5)), D=new Int32Array(n), W=new Int32Array(n);
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){let i=x-t,j=y-t,s=Math.max(-i,j),b=j<=0||i>=0?1:rows[s][s+i+j];let u=b?x:y,v=b?y:x;A[u][v]=1;D[u]++;B[v][u>>5]|=1<<(u&31);}
 for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(A[u][v])W[v]+=D[u];
 const sum=D.reduce((s,d)=>s+d*d,0), cnt=[0,0], P=[], target=sum-prev2;
 const hist=new Uint16Array(n);for(const d of Dprev)hist[d]++;
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){
  const a=A[x][y], cor=a?D[x]:D[y];
  const base=D[x]**2+D[y]**2+2*(W[x]+W[y]-cor)-(2*n-3-D[x]-D[y]);
  const k=(base-target)/2;if(k<0||!Number.isInteger(k)||k>Math.min(n-1-D[x],n-1-D[y]))continue;
  let c=0;for(let j=0;j<B[x].length;j++)c+=pc(B[x][j]&B[y][j]);if(c!==k)continue;
  cnt[0]++;let H=hist.slice(),ok=true;
  for(let i=0;i<n;i++)if(i!==x&&i!==y){const d=D[i]-A[i][x]-A[i][y];if(H[d]===0){ok=false;break;}H[d]--;}
  if(ok){cnt[1]++;P.push([x-t,y-t]);}
 }
 if(t<=5||cnt[1]!==1||t%100===0)records.push({t,cnt,P});
 if(!P.some(([x,y])=>x===-t&&y===t)||t>=4&&P.length!==1)throw Error('wrong '+t);
 if(t===4){
   const v=Array.from({length:n},(_,i)=>i), used=new Set(), map=[];
   let count=0;function visit(i){if(i===n){count++;return;}
    for(const j of v)if(D[i]===D[j]&&!used.has(j)&&map.every((k,s)=>A[i][s]===A[j][k])){
     map.push(j);used.add(j);visit(i+1);used.delete(j);map.pop();
    }
   }
   visit(0);if(count!==1)throw Error('base symmetry');
 }
 Dprev=D;prev2=sum;
 }
 return records;
}
const R=test(500);
const counts=R.filter(x=>x.t>=100).map(x=>x.cnt[0]);
if(counts.join()!=='19,27,37,38,33')throw Error('triangle moment fingerprint');
```

This leaves the unbounded problem open: explain why the full score histogram peels at every time, or find the first time it does not. A separate issue is recognition from a bare board without a known expected score vector.
