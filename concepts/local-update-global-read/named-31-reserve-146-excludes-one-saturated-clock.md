# The 146-block named reserve: no saturated clock

**Finite-exact:** A 146-progression Steiner sheet in the named 31-site reserve, if one exists, must have progression occupancies (49,49,48) up to rotation. The alternative (50,49,47) has no completion. This does not assert existence or impossibility for (49,49,48).

Use the [named reserve's fifteen mixed signatures](https://github.com/eliottcassidy2000/math/blob/ca4f175d235f3190b790b84118c061d26838e297/research/tournament-31-residual-parity-triple-clock-obstruction.md) and the [two-saturated-clock obstruction](https://github.com/eliottcassidy2000/math/blob/d237b5f7a4b094d7f7bd023d6babf57e37e00f63/research/tournament-31-named-reserve-two-saturated-clocks-impossible.md). The reserve is invariant under multiplying coordinates by 3: it cycles X,Y,Z and permutes the fifteen sorted signatures (direct substitution in their list). Thus suppose X is saturated. A legal triangle never uses two of its rainbow edges, so for mixed types XXY, YYZ, ZZX their counts are respectively 0,4,5. Indeed the X leave forces five ZZX triangles, and the nine-block nonprogression budget then forces four YYZ triangles. This means 8 Y holes and 14 Z holes.

Normalize the unique distance-one leave edge of X at 0. For all 24 rainbow orders, choose a mixed ZZX triangle on each X edge, demanding all ten resulting Z edges be distinct. The fifteen signatures give 416 surviving ordered bundles. The resulting ten-edge Z subgraph is already Eulerian: replacing an edge {u,v} of the X pentagon by its two Z edges through a tip preserves its mod-two boundary {u,v}. Since the final Z leave is Eulerian as well, the other four Z edges, from the four YYZ triangles, must themselves be Eulerian. A simple four-edge Eulerian graph is one four-cycle. No search over the Y positions is necessary unless this test passes.

Enumerate the 775 distinct four-cycles of the Z clock, each at its least vertex and in the direction with the smaller first neighbor. Discard intersections of their edge sets with the ten-edge bundle. For every remaining union, compute the unique rational progression fill of the complementary Z pairs, using the [odd-clock exact inverse](https://github.com/eliottcassidy2000/math/blob/35ab4f6e7c76df7ca759d60c6a145d66570bbb67/research/tournament-mersenne-rainbow-leave-placement-exact-small-clocks.md). Layer elimination started at zero yields R=(2I+J)F_0, so subtract sum(R)/33 and halve coordinatewise (N+2=33). Reconstruct the other four layers and require every coefficient to be zero or one. No union passes the binary test. Thus the 146 case can now be restricted to three deficient clocks, namely (49,49,48), where the mixed counts are (2,3,4) if Z is the least occupied clock.

Archive checks: [Pasch pair shadows](https://github.com/eliottcassidy2000/math/blob/493124e0d811fb1f3f6689883c3fd55ea8849029/research/ramanujan-pasch-trade-same-tournament-shadow-different-integral-gluing.md) distinguish cycle-level agreement from integral gluing; [conductor extremal classifications](https://github.com/eliottcassidy2000/math/blob/60e2c9fba8aecc57f7dff9ac360112235955f4c6/05-knowledge/results/conductor_extrema_20261019/conductor_extremal_classification_session7.md) distinguish eliminating an endpoint configuration from determining every intermediate case; [tripartite Ferrers cycles](https://github.com/eliottcassidy2000/math/blob/e7ace96d2e0bdd674941b35633af525340710a22/research/riemann-pollock-tripartite-pentagon-period-and-egf.md) show how a small forced circulation can constrain a larger patch.

## Standalone replay

```js
function search(){
const N=31, mod=x=>(x%N+N)%N, E=(a,b)=>Math.min(a,b)*N+Math.max(a,b), ds=[[1,2,4,8,15],[3,6,12,7,14],[5,10,11,9,13]], di=ds.map(a=>new Set(a));
const type=(a,b)=>{let d=Math.abs(a-b);return Math.min(d,N-d);};
const allowed=new Set("1/7/8 1/3/4 2/14/15 2/6/8 4/12/15 3/9/12 3/7/10 5/12/14 6/11/14 6/7/13 1/9/10 2/11/13 4/5/9 5/11/15 8/10/13".split(" ").map(x=>x.split("/").map(Number).sort((a,b)=>a-b).join("/")));
const Y=new Map(), T1=[], T2=[];
for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++){
const d=[type(a,b),type(a,c),type(b,c)];if(!allowed.has([...d].sort((a,b)=>a-b).join("/")))continue;
const tags=[[],[],[]], ee=[E(a,b),E(a,c),E(b,c)];for(let i=0;i<3;i++)tags[di.findIndex(s=>s.has(d[i]))].push(ee[i]);
const t={p:[a,b,c],tags};if(tags[0].length===2){let k=tags[1][0];if(!Y.has(k))Y.set(k,[]);Y.get(k).push(t);}else if(tags[1].length===2)T1.push(t);else T2.push(t);
}
function leaves(s,fix){let L=[];const d=[0,1,2,3,4];function perm(i){if(i<5){for(let j=i;j<5;j++){[d[i],d[j]]=[d[j],d[i]];perm(i+1);[d[i],d[j]]=[d[j],d[i]];}return}
for(let a=0;a<(fix?1:N);a++){let p=[a],e=[];for(let x of d){let b=mod(p.at(-1)+s*2**x);e.push(E(p.at(-1),b));p.push(b);}L.push({p:p.slice(0,-1), e,S:new Set(e)});}}
perm(1);return L;}
function fill(holes,scale){const pairs=Array.from({length:5},(_,i)=>Array.from({length:N},(_,s)=>+!holes.has(E(s,mod(s+scale*2**i)))));function run(A,validate){let cnt=[];for(let k=5;k>=1;k--){const i=k%5,p=(i+4)%5,B=Array(N);for(let s=0;s<N;s++){const x=pairs[i][s]-A[s]-A[mod(s+scale*2**i)];if(validate&&x!==0&&x!==1)return false;B[mod(s+scale*2**p)]=x;}cnt[p]=B.reduce((u,v)=>u+v,0);A=B;}return {A,cnt};}const R=run(Array(N).fill(0),false).A,sum=R.reduce((a,b)=>a+b,0)/33,F=R.map(x=>(x-sum)/2);if(F.some(x=>x!==0&&x!==1))return false;return run(F,true);}
const L=leaves(1,true), byX=new Map(),byZ=new Map(), cycles=[];const add=(M,e,t)=>{if(!M.has(e))M.set(e,[]);M.get(e).push(t)};for(const t of T2)add(byX,t.tags[0][0],t);for(const t of T1)add(byZ,t.tags[2][0],t);
for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(di[2].has(type(a,b)))for(let c=a+1;c<N;c++)if(c!==b&&di[2].has(type(b,c)))for(let d=b+1;d<N;d++)if(d!==c&&di[2].has(type(c,d))&&di[2].has(type(d,a)))cycles.push([E(a,b),E(b,c),E(c,d),E(d,a)]);
let bases=0,zpass=0,ytry=0,win=0,first=null;
for(const l of L){const z=new Set();
function build(i,tt){if(i===5){bases++;for(const C of cycles){if(C.some(e=>z.has(e)))continue;const f=fill(new Set([...z,...C]),5);if(!f)continue;zpass++;const y=new Set();
function full(j,uu){if(j===4){ytry++;const g=fill(y,3);if(g){win++;if(!first)first={x:l.p,z:[...z,...C].map(e=>[Math.floor(e/N),e%N]),y:[...y].map(e=>[Math.floor(e/N),e%N]),zcount:f.cnt,ycount:g.cnt,mixed:[...tt,...uu].map(t=>t.p)};}return;}
for(const t of byZ.get(C[j])??[]){const [a,b]=t.tags[1];if(y.has(a)||y.has(b))continue;y.add(a);y.add(b);full(j+1,[...uu,t]);y.delete(a);y.delete(b);}}
full(0,[]);
}return;}
for(const t of byX.get(l.e[i])??[]){const [a,b]=t.tags[2];if(z.has(a)||z.has(b))continue;z.add(a);z.add(b);build(i+1,[...tt,t]);z.delete(a);z.delete(b);}}
build(0,[]);}
return {bases,cycles:cycles.length,zpass,ytry,win,first}}

const r=search();
if (r.bases!==416 || r.cycles!==775 || r.zpass!==0) throw Error(JSON.stringify(r));
console.log(r);
```
