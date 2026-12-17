# A first-round Petersen minimax choice forces its entire local continuation

The [all-depth minimax theorem](https://github.com/eliottcassidy2000/math/blob/a6fc5ffa20070a183f808d0415a5d180eeb03f79/research/golden-geodesic-petersen-linear-stretch-all-depths.md) gives stretch 4/3 and one two-phase schedule. In the class where each replacement ring reads only its own bridge pattern, that continuation is **unique for each first-round optimum**. Thus there are exactly 24 optimal schedules in original charge labels at any depth r≥1, not new choices at each depth.

Take the first-round charge list h=(0,0,1,0,2,2,0,1,1,0) with the same port order. The five tight input words have masks 1902,20851,23784,26307,27702, each of weight eight. For any one of them the first-round weight is exactly 4/3 times its shortest lift. At every subsequent round each must therefore get a pointwise shortest lift: the remaining inflation of at least 3 per round cannot be undone. In any optimal local section, the unique rank-two descendant of a vertex must charge at least one of its three nonzero patterns, as the three shortest arcs do not sum to zero. Among the five tight input words, at each original vertex two of the three nonzero patterns are used, both twice. Charging either would violate one tight input. So the only possible charge is the unused pattern, and local linearity fixes the rest of that ring.

There is no choice hiding at the rank-one or rank-zero vertices: a nonzero rank-one pattern has a unique short arc at a three-port ring, while two-port rings give a length-two tie. For the persistent minimal-support construction arising here, every spacer (degree two) with a live rank-one pattern has two equally short arcs. Those ties remain free and do not alter the named rank-two charge schedule or any weights. Accordingly the count 24 is for **charge schedules**, not a count of full physical sections. Each forced rank-two continuation is attained by the prior two-phase witness. The 24 first-round optima form one orbit, so the calculation for the displayed representative transports to all of them.

What recurses is a tight family of marked input words that prohibits future decisions. This classifies persistent local charge schedules; it does not assert that every nonlocal optimal section has the same internal wiring.

```js
const V=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)V.push(1<<a|1<<b);
const I=V.map(()=>[]);let m=0;for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!(V[i]&V[j])){I[i].push(m);I[j].push(m++);}
const wt=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const X=[];for(let x=1;x<1<<15;x++){const T=I.map(L=>L.reduce((s,e,j)=>s|(x>>e&1)<<j,0));if(!T.some(v=>wt(v)%2))X.push([wt(x),T.map(v=>v?Math.log2(7^v):-1),x]);}
const h=[0,0,1,0,2,2,0,1,1,0],count=(h,T)=>T.filter((v,j)=>v===h[j]).length;
const tight=X.filter(([n,T])=>2*count(h,T)===n);
const allow=h.map((_,i)=>[0,1,2].filter(k=>!tight.some(([n,T])=>T[i]===k)));
const B=[];function go(v){if(v.length===10){if(X.every(([n,T])=>2*count(h,T)+count(v,T)<=n))B.push(v);return;}for(const k of allow[v.length])go([...v,k]);}go([]);
if(tight.map(x=>x[2]).join()!=="1902,20851,23784,26307,27702"||B.length!==1||B[0].join()!=="1,2,0,1,0,1,2,2,0,1")throw Error("schedule");
const hist=h.map((_,j)=>[0,1,2].map(k=>tight.filter(([,T])=>T[j]===k).length));
if(hist.some(row=>row.sort((a,b)=>a-b).join()!=="0,2,2"))throw Error("tight history");
```
