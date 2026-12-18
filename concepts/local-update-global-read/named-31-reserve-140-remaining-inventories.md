# The named 31-site reserve at 140: four remaining inventory profiles

Heraclitus's [physical 143 exclusion](https://github.com/eliottcassidy2000/math/blob/737f515c3659a9e96b14755b5df44952ffdcdf5c/research/heraclitus-named-steiner-143-excluded-by-eight-middle-clock-orbits.md) gives the upper bound of 140. Here is an independent signature-first replay of that exclusion, and the aggregate inventory census for the next rung. Attainment at 140 is not established.

At 140 there are fifteen mixed triangles. Run the [mod-33 and port-boundary tests](https://github.com/eliottcassidy2000/math/blob/393d19c38f5df2ba1de458b7e71ff96de87b4300/research/tournament-31-named-143-progression-port-boundary-filter.md) on their signature multisets. A deficiency is 50 minus a progression count. The surviving rows, each including its three cyclic rotations, are:

| Deficiencies | Mixed-type counts XXY, YYZ, ZZX | Inventories per rotation |
|---|---|---:|
| (0,5,5) | (0,10,5) | 56 |
| (3,2,5) | (3,4,8) | 1,075 |
| (2,4,4) | (3,7,5) | 1,350 |
| (3,3,4) | (4,5,6) | 1,100 |

Thus **10,743 aggregate inventories** remain, not physical sheets. The saturated-clock branch is first possible here under the [transported charge bound](https://github.com/eliottcassidy2000/abstract-structures/blob/318026d3aa0bddc641ec046038d701ff3fd07570/concepts/local-update-global-read/named-31-reserve-saturation-needs-fifteen-mixed-triangles.md).

## Independent test at 143

Start from the three rotated lists of 225 surviving inventories of mixed types (3,4,5). Enumerate physical triangles within each named signature, indexing candidates by their singleton port. The three-port group is translated so that the smallest port of its first occupied signature meets vertex zero. Every translation orbit has a representative under this normalization, though more than one may survive. To see existence, take any edge of that signature to zero by translation; then the least port of the signature also meets zero, because all encoded pair keys at zero precede every key not at zero. Distinct orderings within a repeated signature are removed by strictly increasing indices.

Split the four-port group into pairs and join their masks by XOR to match the three-port boundary. Reject edge collisions and test the middle clock by the unique binary inverse. For each remaining partial placement and allowed five-port signature inventory, split five into three plus two, join their endpoint masks, and test the remaining two clocks. The binary inverse verifies all layers, not only the base-layer return.

| First clock | Middle-clock prefixes at this anchor | Edge-disjoint extensions at this anchor | Full sheets |
|---|---:|---:|---:|
| X | 16 | 324 | 0 |
| Y | 10 | 242 | 0 |
| Z | 0 | 0 | 0 |

Here representatives are not canonical under translation, unlike the independent 5,3,0 and 174 census. The exclusion agrees. No cyclic permutation of the physical triangle bank is assumed.

Related archive mechanisms: the [ninth-power verifier](https://github.com/eliottcassidy2000/math/blob/49f4977f0de82c313e872ea681ecebcbe1c09e1a/04-computation/verify_ninth_power_ladder_minimum_20261212.js) matches halves rather than enumerating their full Cartesian product; the [reciprocity boundary transfer](https://github.com/eliottcassidy2000/math/blob/3d5edd5b491c55f6d78fa19671b0156d50440f2d/research/reciprocity_xor_lucas_triangle_boundary_transfer_20261214.md) keeps vertex parities distinct from sign information; the [projective-plane Catalan host](https://github.com/eliottcassidy2000/math/blob/fddf7cd1904e78b47cfef8ec19470856f3535d75/research/hardy_erdos600_singer_small_triangle_free_rounding_hosts_20261213.md) distinguishes a compressed description from physical incidence.

## Replays

The first snippet lists the exact aggregate counts. The second recreates the named reserve and verifies all three physical exclusions at 143.

```js
const D=[[1,2,4,8,15],[3,6,12,7,14],[5,10,11,9,13]], md=x=>(x%31+31)%31;
const VV="1/7/8 1/3/4 2/14/15 2/6/8 4/12/15 3/9/12 3/7/10 5/12/14 6/11/14 6/7/13 1/9/10 2/11/13 4/5/9 5/11/15 8/10/13".split(" ").map(s=>D.map(R=>R.map(x=>+s.split("/").map(Number).includes(x))));
const V=VV.map(A=>[A.map(a=>a.reduce((x,y)=>x+y)),A.map(a=>a.reduce((x,y,i)=>x+y*(-2)**i,0))]);
function census(n){
const U=[[],[],[]];for(let i=0;i<V.length;i++){const [A,B]=V[i],c=A.indexOf(2);U[c].push([B[c],B[(c+1)%3],VV[i]]);}
const md33=x=>(x%33+33)%33;
function gen(g,n){const M=new Map();function r(i,h,a,b,p,q){if(i===5){if(!h){const k=md33(a)*33+md33(b);if(!M.has(k))M.set(k,[]);M.get(k).push([p,q]);}return;}for(let f=0;f<=h;f++){const v=U[g][i];r(i+1,h-f,a+f*v[0],b+f*v[1],p.map((x,j)=>x+f*v[2][g][j]),q.map((x,j)=>x+f*v[2][(g+1)%3][j]));}}r(0,n,0,0,[0,0,0,0,0],[0,0,0,0,0]);return M;}
const portMap=new Map();
function pset(c,A){const key=c+":"+A.join();if(portMap.has(key))return portMap.get(key);let p=1;
for(let i=0;i<5;i++)for(let j=0;j<A[i];j++){const d=D[c][i];p=((p<<d)|(p>>>(31-d))|(p>>>d)|(p<<(31-d)))&0x7fffffff;}portMap.set(key,p);return p;}
const G=U.map((_,i)=>Array.from({length:n+1},(_,j)=>gen(i,j))),out=[],cache=new Map();
function closed(c,A,B){const L=A.map((x,i)=>x+B[i]), k=c+":"+L.join(",");if(cache.has(k))return cache.get(k);
let mask=1n;const P=(1n<<31n)-1n;for(let i=0;i<5;i++){const q=BigInt(D[c][i]),r=31n-q;for(let h=0;h<L[i];h++)mask=((mask<<q)|(mask>>r)|(mask<<r)|(mask>>q))&P;}
const ok=!!(mask&1n);cache.set(k,ok);return ok;}
for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++){const c=n-a-b,R=[(2*a+c-5)/3,(2*b+a-5)/3,(2*c+b-5)/3];if(R.some(x=>x<0||x%1))continue;
let all=0, pass=0, ports=0;for(const [X,H] of G[0][a])for(const [Y,K] of G[1][b]){if(md33(X%33+Math.floor(Y/33))!==11)continue;
const W=G[2][c].get(md33(11-Y%33)*33+md33(11-Math.floor(X/33)))??[];all+=H.length*K.length*W.length;for(const [H0,H1] of H)for(const [K1,K2] of K){if(!closed(1,H1,K1))continue;for(const [W2,W0] of W)if(closed(0,H0,W0)&&closed(2,K2,W2)){pass++;const [A,B,C]=[pset(1,H1),pset(2,K2),pset(0,W0)];if((A&B)&&(B&C)&&(C&A))ports++;}}}
if(all)out.push([R,[a,b,c],all,pass,ports]);}
return out;
}

const R=census(15).filter(r=>r[4]);
if(R.length!==12||R.reduce((s,r)=>s+r[4],0)!==10743)throw Error("140 totals");
console.log(R);
```

```js
const N=31,P=[[[0,1,3],[0,4,12],[0,5,14],[0,6,16],[0,7,18]],[[0,1,5],[0,2,10],[0,3,14],[0,6,18],[0,7,16]],[[0,1,7],[0,2,11],[0,3,15],[0,4,14],[0,5,13]],[[0,1,9],[0,2,5],[0,4,15],[0,6,19],[0,7,17]],[[0,1,11],[0,2,7],[0,3,19],[0,4,13],[0,6,14]],[[0,1,12],[0,2,6],[0,3,13],[0,5,22],[0,7,15]],[[0,1,13],[0,2,22],[0,3,7],[0,5,15],[0,6,23]],[[0,1,14],[0,2,23],[0,3,9],[0,4,20],[0,5,12]],[[0,1,15],[0,2,9],[0,3,21],[0,4,23],[0,5,11]],[[0,1,17],[0,2,27],[0,3,8],[0,7,20],[0,9,19]],[[0,1,21],[0,2,14],[0,3,27],[0,5,23],[0,6,15]],[[0,1,23],[0,2,15],[0,3,20],[0,4,10],[0,5,24]],[[0,1,25],[0,2,19],[0,3,11],[0,4,22],[0,5,21]],[[0,1,27],[0,2,18],[0,3,25],[0,7,21],[0,8,19]],[[0,1,29],[0,4,17],[0,5,25],[0,7,23],[0,9,21]],[[0,1,18],[0,2,28],[0,4,25],[0,7,22],[0,8,20]],[[0,1,19],[0,2,26],[0,3,23],[0,4,21],[0,6,22]],[[0,1,20],[0,2,24],[0,3,26],[0,4,18],[0,6,21]],[[0,1,4],[0,2,12],[0,5,16],[0,6,13],[0,8,17]],[[0,1,6],[0,2,13],[0,3,10],[0,4,16],[0,8,22]],[[0,1,8],[0,2,21],[0,3,16],[0,4,9],[0,6,17]],[[0,1,10],[0,2,8],[0,3,18],[0,4,11],[0,5,17]],[[0,1,26],[0,2,16],[0,3,12],[0,4,24],[0,8,18]]];
const key=t=>t.slice().sort((a,b)=>a-b).join(",");
const gone=new Set();for(const B of P)for(const T of B)for(let s=0;s<N;s++)gone.add(key(T.map(x=>(x+s)%N)));
const md=x=>(x%N+N)%N, d=x=>Math.min(md(x),md(-x)), lab=[1,3,5];
const D=lab.map(a=>Array.from({length:5},(_,i)=>d(a*2**i)));
const C=(a,b)=>D.findIndex(S=>S.includes(d(a-b)));
const wt=(a,b,c)=>(-2)**D[c].indexOf(d(a-b));
const e=t=>t.map((x,i)=>[x,t[(i+1)%t.length]]);
const ek=(a,b)=>Math.min(a,b)*31+Math.max(a,b);
const eq11=x=>((x%33)+33)%33===11;
const one=D.map(()=>new Map());
for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++){
 const t=[a,b,c];if(gone.has(key(t)))continue;
 const E=e(t), cols=E.map(z=>C(...z));
 if(new Set(cols).size===1)continue;
 if(new Set(cols).size!==2)throw Error("three colors");
 const s=cols.find(i=>cols.filter(j=>i===j).length===1);
 const k=ek(...E[cols.indexOf(s)]);if(one[s].has(k))throw Error("ambiguous singleton");
 one[s].set(k,t);

}

const T=[[1,9,10],[1,7,8],[1,3,4],[2,14,15],[2,11,13],[2,6,8],[3,9,12],[3,7,10],[4,12,15],[4,5,9],[5,12,14],[5,11,15],[6,11,14],[6,7,13],[8,10,13]];
const type=T.map(t=>D.findIndex(S=>t.filter(i=>S.includes(i)).length===1));
const port=T.map((t,i)=>t.find(d=>D[type[i]].includes(d)));
const V=T.map(t=>D.map(S=>[t.filter(x=>S.includes(x)).length,S.reduce((a,d,j)=>a+(t.includes(d)?(-2)**j:0),0)]));
const INV=[],Q={},R={}, inv=Array(15).fill(0), cache=new Map;
function possible(v){
  let key=String(v);if(cache.has(key))return cache.get(key);
  let p=1;
  for(let i=0;i<15;i++)for(let j=0;j<v[i];j++){
    let d=i+1;p=((p<<d)|(p>>>(31-d))|(p>>>d)|(p<<(31-d)))&0x7fffffff;
  }
  const ok=!!(p&1);cache.set(key,ok);return ok;
}
function visit(j,k,a,b,c,x,y,z){
 if(!k){
   const v=[a,b,c];if(v.some(s=>s<5||s%3!==2)||[x,y,z].some(s=>(s%33+33)%33!==11))return;
   const key=String(v.map(s=>(s-5)/3));Q[key]=(Q[key]||0)+1;
   const ports=Array.from({length:3},()=>Array(15).fill(0)), edges=Array.from({length:3},()=>Array(15).fill(0));
   for(let l=0;l<15;l++)if(inv[l]){
     ports[type[l]][port[l]-1]+=inv[l];
     for(let d of T[l])edges[D.findIndex(S=>S.includes(d))][d-1]+=inv[l];
   }
   if(edges.some(v=>!possible(v)))return;
   (R[key]??=[0,0])[0]++;
   for(let i=0;i<3;i++)if(!possible(ports[i].map((s,j)=>s+ports[(i+1)%3][j])))return;
   R[key][1]++;INV.push({key,inv:inv.slice()});return;
 }
 if(j===15)return;
 const [[A,X],[B,Y],[C,Z]]=V[j];
 for(let i=0;i<=k;i++){inv[j]=i;visit(j+1,k-i,a+i*A,b+i*B,c+i*C,x+i*X,y+i*Y,z+i*Z);}
 inv[j]=0;
}
visit(0,12,0,0,0,0,0,0);

const ts=T.map((a,i)=>[...one[type[i]].values()].filter(t=>e(t).map(r=>d(r[0]-r[1])).sort((a,b)=>a-b).join()===[...a].sort((a,b)=>a-b).join()).map(t=>{
 const es=e(t).map(r=>ek(...r)),p=e(t).find(r=>C(...r)===type[i]);return {t,es,p:ek(...p),m:(1<<p[0])^(1<<p[1])};
}).sort((a,b)=>a.p-b.p).map((t,j)=>({...t,j})));
if(ts.some(g=>g.length!==31))throw Error("signatures");
const table=D.map((_,c)=>{const edge=Array.from({length:5},(_,i)=>Array.from({length:31},(_,s)=>ek(s,md(s+lab[c]*2**i))));const U=new Map();
function run(E,A,bin){const fc=Array(5);for(let j=5;j>=1;j--){let i=j%5,p=(i+4)%5,B=Array(31);for(let s=0;s<31;s++){const x=E[i][s]-A[s]-A[md(s+lab[c]*2**i)];if(bin&&x!==0&&x!==1)return false;B[md(s+lab[c]*2**p)]=x;}fc[p]=B;A=B;}return fc;}
const zero=()=>Array.from({length:5},()=>Array(31).fill(0)),base=run(Array.from({length:5},()=>Array(31).fill(1)),zero()[0],false)[0];
for(let i=0;i<5;i++)for(let s=0;s<31;s++){const E=zero();E[i][s]=-1;U.set(edge[i][s],run(E,zero()[0],false)[0]);}
function fill(holes){const R=base.slice();for(const a of holes){const a0=U.get(a);for(let j=0;j<31;j++)R[j]+=a0[j];}
const sm=R.reduce((x,y)=>x+y)/33;for(const x of R)if(x!==sm&&x!==sm+2)return false;
const F=R.map(x=>(x-sm)/2),E=edge.map(row=>row.map(a=>+!holes.has(a)));
return run(E,F,true);}
return {fill};});
function cs(s,f,fix){const L=[],es=new Set();
function rec(i,m){
 if(i===s.length){f(L,m);return;}
 const a=s[i],P=ts[a],z=(i&&a===s[i-1])?L[i-1].j+1:0;
 for(let j=z;j<P.length;j++){const v=P[j];if(i===0&&fix&&v.t.indexOf(0)===-1)continue;
 if(i===0&&fix&&v.p>=31)continue;
 if(v.es.some(e=>es.has(e)))continue;L.push(v);for(const e of v.es)es.add(e);rec(i+1,m^v.m);L.pop();for(const e of v.es)es.delete(e);
 }}rec(0,0);}
function checkL(LL){const E=new Set();for(const l of LL)for(const v of l)for(const e of v.es){if(E.has(e))return false;E.add(e);}return E;}
function group(i){return i===-1?null:type[i];}
function lookup(s){const H=new Map();cs(s,(L,m)=>{if(!H.has(m))H.set(m,[]);H.get(m).push(L.slice());},false);return H;}
function visitCase(x){
const groups=INV.filter(t=>t.key.split(",").map(Number)[(x+2)%3]===3), ys=(x+1)%3,zs=(x+2)%3;
let near=0, stage2=0, stage3=0,win=0,first=null, overlap=0;
const L=new Map();for(const u of groups){let M=type.map((c,i)=>Array(u.inv[i]).fill(i)),A=M.filter((_,i)=>type[i]===ys).flat(),B=M.filter((_,i)=>type[i]===zs).flat(),C0=M.filter((_,i)=>type[i]===x).flat(),k=[A,B].join("|");if(!L.has(k))L.set(k,{A,B,tail:[]});L.get(k).tail.push(C0);}
let ii=0;for(const {A,B,tail} of L.values()){++ii;
 const b1=B.slice(0,2),b2=B.slice(2), HB=lookup(b2), Good=[],B1=[];cs(b1,(l,m)=>B1.push([l.slice(),m]),false);cs(A,(LA,ma)=>{
  for(const [LB1,mb] of B1)for(const LB2 of HB.get(ma^mb)??[]){
    const LB=[...LB1,...LB2];
    if(b1.at(-1)===b2[0]&&LB1.at(-1).j>=LB2[0].j)continue;near++;const E=checkL([LA,LB]);if(!E)continue;overlap++;
    const yH=new Set([...E].filter(h=>C(Math.floor(h/31),h%31)===ys));if(!table[ys].fill(yH))continue;stage2++;Good.push({LA:LA.slice(),LB,ma,E});
  }
 },true);
 if(!Good.length)continue;
 for(const e0 of tail){const h1=e0.slice(0,3),h2=e0.slice(3),HC=lookup(h2);
 cs(h1,(LC1,mc)=>{for(const {LA,LB,ma,E} of Good){
  if(LC1.some(v=>v.es.some(e=>E.has(e))))continue;for(const LC2 of HC.get(ma^mc)??[]){
   if(h1.at(-1)===h2[0]&&LC1.at(-1).j>=LC2[0].j)continue;
   const LC=[...LC1,...LC2],EE=checkL([LA,LB,LC]);if(!EE)continue;stage3++;
   const lists=[x,zs].map(c=>new Set([...EE].filter(h=>C(Math.floor(h/31),h%31)===c))), ans=lists.map((H,i)=>table[[x,zs][i]].fill(H));
   if(ans.some(x=>!x))continue;win++;if(!first)first={mix:[...LA,...LB,...LC].map(u=>u.t),ans};
  }
 }},false);
 }
}
return {x,groups:groups.length,pairs:L.size,near,overlap,stage2,stage3,win,first};}

for(let c=0;c<3;c++){
 let s=0,H=new Set();for(let i=0;i<5;i++){const t=md(s+lab[c]*2**i);H.add(ek(s,t));s=t;}
 if(table[c].fill(H)?.flat().reduce((s,a)=>s+a,0)!==50)throw Error("rainbow control");
}
for(const x of [0,1,2]){
 const r=visitCase(x);if(r.stage2!==[16,10,0][x]||r.stage3!==[324,242,0][x]||r.win)throw Error(JSON.stringify(r));
 console.log(r);
}
```
