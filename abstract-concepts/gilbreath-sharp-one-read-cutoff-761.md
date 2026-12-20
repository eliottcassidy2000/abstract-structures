# Sharp cutoff 761 for one exact read of the row-110 Gilbreath seed

On the same linked wheel model, first 262,144 prime half-gaps after 3, consider only panels consisting of **every odd prime up to a cutoff B**. The exact worst-case query budget for the full integer row 110 and the earlier leading values is:
- At least two exact half-gap queries if B < 761.
- Exactly one if 761 ≤ B < 1223. Read zero-based half-gap 224658.
- Zero if B ≥ 1223, as in the [previous replay](https://github.com/eliottcassidy2000/abstract-structures/blob/2a5707204c04165efbe708a21d8da99d8c85d5d5/abstract-concepts/gilbreath-row110-sparser-zero-query-panel-and-query-frontier.md).

This is a different tradeoff from [Shannon’s sparse zero-read panels](https://github.com/eliottcassidy2000/math/blob/7f7a94e9d3ed66d90211ab5f458783d21478ce22/research/shannon-gilbreath-row110-optimal-nine-prime-panel-decision-diagram.md). It neither assumes a bound on edits nor proves an infinite prime statement.

## Both lower bounds

At zero-based raw sites 202315–202317 replace (6,6,7) with (4,6,9), retaining the coarse bands and section endpoints. Only two positions shift, to 2784487 = 1237·2251 and 2784499 = 761·3659. Row-110 cell 202235 changes from 0 to 2. At sites 224658–224659 replace (5,3) with (3,5). The only shifted position is 3117427 = 1223·2549; row-110 cell 224611 changes from 1 to 5. The second witness survives until 1223. Both survive below 761. Their changed raw coordinates are disjoint; on the actual transcript any single named read leaves at least one of these two alternatives. Thus adaptation cannot avoid a second read below 761.

## At 761 the single read suffices

Construct the forward/backward linked wheel, make blocks between singleton layers, and join blocks into components when a depth-110 cone can meet them both, or by transitive chaining of this relation. The components have independent choices and disjoint sets of potentially changed output coordinates. Exact comparison on this finite fixture gives 625 components and 144,285 summed local choices (at most 65,536 choices in one component). All components are output-constant except the one containing raw site 224658. That component has 128 choices and two output signatures, and both branches of the exact read at 224658 are output-constant. All earlier leading values are included in the signatures. The next two rows are deterministic from row 110 and their binary property follows on the actual branch; a read is not a claim that arbitrary replies force the actual seed.

## Archive comparisons

- [Arithmetic continuation map](https://github.com/eliottcassidy2000/math/blob/c90e31d8d95f7e41a55db5ad77b65be183c5d75e/05-knowledge/results/research_continuation_map_20261208.md): ordered leg values are interface data, not just a count; likewise keep the location of the read.
- [Toothpick partner clocks](https://github.com/eliottcassidy2000/math/blob/d3bfef486a94011d4a7aa0b0f8ba28ec058362c2/research/gauss-toothpick-partner-clocks-four-vertex-hamilton-family.md): a marginal can collapse histories while a named endpoint keeps the decisive distinction.
- [Tournament spectral blocks and sine products](https://github.com/eliottcassidy2000/math/blob/f806dda8de9ccd80a508973ceb5224d30ae098c3/01-canon/theorems/THM-1875-the-reduction-is-a-product-of-trigonometric-functions.md): separated components justify an exact combination, not an independence assumption within any component.

## Replay

```js
const N=262144,D=110,S=new Uint8Array(4000000),P=[];for(let i=2;i<S.length&&P.length<N+2;i++)if(!S[i]){P.push(i);for(let k=i*i;k<S.length;k+=i)S[k]=1;}
const G=Int16Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2), A=[G];
for(let t=1;t<=D;t++){const q=A.at(-1),r=new Int16Array(q.length-1);for(let i=0;i<r.length;i++)r[i]=Math.abs(q[i+1]-q[i]);A.push(r);}

const L=new Uint16Array(N),H=new Uint16Array(N);for(let j=0;j<N;j++){const g=G[j];L[j]=g<3?g:3+4*Math.floor((g-3)/4)+((g-3)&1);H[j]=L[j]+2*(g>=3);}
const X=new Uint16Array(D+1200),Y=new Uint16Array(D+1200);
function replay(j,k,gaps){let l=j,r=k-1,a=X,b=Y,w=0;a.set(gaps);
for(let t=1;t<=D;t++){const p=A[t-1],q=A[t],lo=Math.max(0,l-1),hi=Math.min(q.length-1,r);let s=hi+1,h=lo-1;
for(let i=lo;i<=hi;i++){const x=i<l?p[i]:a[i-l],y=i+1>r?p[i+1]:a[i+1-l];const v=Math.abs(x-y);b[i-lo]=v;if(v!==q[i]){if(s>hi)s=i;h=i;}}
if(lo===0&&b[0]>1)w=1;if(h<s)return w?[1]:null;b.copyWithin(0,s-lo,h-lo+1);l=s;r=h;[a,b]=[b,a];}
return [w,l,A[D][l],a[0]];}
function census(wheel,extra=0){
const allow=new Uint8Array(4600000);allow.fill(1);for(const p of P)if(p>2&&(p<=wheel||p===extra))for(let x=2*p;x<allow.length;x+=p)allow[x]=0;
const at=[[3]];for(let j=0;j<N;j++){const curr=at[j],nx=[];for(const p of curr)for(const g of (L[j]===H[j]?[L[j]]:[L[j],H[j]])){const x=p+2*g;if(allow[x]&&!nx.includes(x))nx.push(x);}if(nx.length===0)throw Error(j);at.push(nx);}
for(let j=N-1;j>=0;j--){const nn=at[j+1];at[j]=at[j].filter(p=>nn.includes(p+2*L[j])||nn.includes(p+2*H[j]));}
let n=0,cert=0,live=0,records=[],sections=[],maxwidth=0;
for(let j=0;j<N;){if(at[j].length!==1)throw Error("left");let k=j+1;while(k<N&&at[k].length!==1)k++;
if(at[k].length!==1)throw Error("terminal");if(k>j+1){const paths=[],v=[],bad=[];const dfs=(i,p,b)=>{
if(i===k){paths.push([...v]);if(b){const q=replay(j,k,v);if(q)bad.push([b,q]);}return;}
for(const g of (L[i]===H[i]?[L[i]]:[L[i],H[i]])){const x=p+2*g;if(at[i+1].includes(x)){v.push(g);dfs(i+1,x,b|((g!==G[i])<<(i-j)));v.pop();}}};
dfs(j,at[j][0],0);n+=paths.length-1;maxwidth=Math.max(maxwidth,k-j);
if(bad.length){let best=99,bs=0;for(let m=1;m<1<<(k-j);m++){let pop=0;for(let u=m;u;u&=u-1)pop++;if(pop<best&&bad.every(([b])=>Boolean(b&m))){best=pop;bs=m;}}cert+=best;live+=bad.length;records.push({j,k,bad,bs,best});}
sections.push({j,k,paths,bad});}
j=k;}
return {wheel,n,cert,live,records,sections,maxwidth};}

function full(w,e){const sec=census(w,e).sections,cps=[];let cur=[],last=-999;for(const s of sec){if(s.j-last>D&&cur.length){cps.push(cur);cur=[];}cur.push(s);last=s.k-1;}if(cur.length)cps.push(cur);
const R=G.slice();for(const s of sec)R.set(s.paths[0],s.j);
const T=[R];for(let t=1;t<=D;t++){const z=T[t-1],r=new Uint16Array(z.length-1);for(let i=0;i<r.length;i++)r[i]=Math.abs(z[i]-z[i+1]);T.push(r);}
function sig(j,k,gaps){let l=j,r=k-1,a=X,b=Y,w=[];a.set(gaps);
for(let t=1;t<=D;t++){const p=T[t-1],q=T[t],lo=Math.max(0,l-1),hi=Math.min(q.length-1,r);let s=hi+1,h=lo-1;
for(let i=lo;i<=hi;i++){const x=i<l?p[i]:a[i-l],y=i+1>r?p[i+1]:a[i+1-l];const v=Math.abs(x-y);b[i-lo]=v;if(v!==q[i]){if(s>hi)s=i;h=i;}}
if(lo===0&&b[0]!==q[0])w.push([t,b[0]]);if(h<s)return JSON.stringify([w,[]]);b.copyWithin(0,s-lo,h-lo+1);l=s;r=h;[a,b]=[b,a];}
let z=[];for(let i=l;i<=r;i++)if(a[i-l]!==T[D][i])z.push([i,a[i-l]]);return JSON.stringify([w,z]);}
function opt(paths,C,G){
 const memo=new Map();function f(p){if(p.every(x=>paths[x].s===paths[p[0]].s))return [0,-1];const key=p.join(",");const old=memo.get(key);if(old)return old;let best=[1e9,-1];
 for(let j=0;j<C.length;j++){const a=[],b=[];for(const i of p)(paths[i].v[C[j]]===L[C[j]+G]?a:b).push(i);if(!a.length||!b.length)continue;const z=1+Math.max(f(a)[0],f(b)[0]);if(z<best[0])best=[z,j];}if(best[1]===-1)throw Error("unseparated");memo.set(key,best);return best;}
 const ids=paths.map((x,i)=>i);let p=ids;const worst=f(p)[0],actual=[];
 while(f(p)[0]){const q=C[f(p)[1]],x=A[0][G+q];actual.push(G+q);p=p.filter(i=>paths[i].v[q]===x);}
 return {worst,actual};
}
let total=0,cost=0,actual=0,max=0;const non=[];
for(const s of cps){const j=s[0].j,k=s.at(-1).k,v=R.slice(j,k),paths=[];
 function go(d){if(d===s.length){paths.push({v:v.slice(),s:sig(j,k,v)});return;}for(const p of s[d].paths){v.set(p,s[d].j-j);go(d+1);}}
go(0);const out=new Set(paths.map(x=>x.s));total+=paths.length;max=Math.max(max,paths.length);
if(out.size>1){const coords=[];for(let i=0;i<k-j;i++)if(paths.some(x=>x.v[i]!==v[i]))coords.push(i);
const o=opt(paths,coords,j);cost+=o.worst;actual+=o.actual.length;non.push({j,k,n:paths.length,types:out.size,...o});}}
return {w,e,total,cost,actual,non,max,n:cps.length};}const result=full(761,0);if(result.cost!==1||result.non[0].actual[0]!==224658)throw Error(JSON.stringify(result));console.log(result);
for(const [j,k] of [[202315,202317],[224658,224659]]){
 const g=G.slice(j,k+1);for(const u of [0,g.length-1])g[u]=g[u]===L[j+u]?H[j+u]:L[j+u];
 let p=P[j+1];const shifted=[];
 for(let u=0;u<g.length;u++){p+=2*g[u];if(p!==P[j+u+2])shifted.push([p,P.find(q=>p%q===0)]);}
 if(p!==P[k+2]||shifted.some(([,q])=>q<761)||!replay(j,k+1,g))throw Error("bad witness");
 console.log({j,k,shifted,old:[...G.slice(j,k+1)],next:[...g],changed:replay(j,k+1,g)});
}
```
