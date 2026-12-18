# Cross-prime stitching vetoes asymmetric Fano scales 7 and 10

**Result.** On the named 410-row carrier the first positive scale with repeated rows and no symmetry restriction is **12**. The normalizer-invariant 12D seed was already known and is checked on every cell below. This is not a universal 12 lower bound.

We retain the [integer normalizer orbit totals](https://github.com/eliottcassidy2000/math/blob/6605f5758de5c6419abd0d1b689293ed6e0b38fa/research/hardy-septenary39-conjugate-orbit-aggregate-excludes-distinct-carriers.md). Their necessary stabilizer-weighted equations rule out scales 1,2,3,4,6,8,11. Scales 5 and 9 have one feasible orbit-total profile each, and their conjugate totals fail modulo 2 even for arbitrary repeated rows.

For either scale 7 or 10, there are exactly two feasible profiles for an order-21 normalizer, and eight distinct conjugate partitions. Use a selector x_k in {0,1} for the profile on each partition. Append the equations "total = first profile + x_k times profile difference" to the 1,225 named transport equations. The selector must be the same integer choice in every characteristic.

| Scale | Consequence mod 3 | Consequence in a second characteristic |
|---:|---|---|
| 7 | all eight x_k = 1 | sum x_k = 1 mod 2 |
| 10 | all eight x_k = 0 | sum x_k = 1 mod 5 |

Each row contradicts itself over actual binary selectors. Here neither characteristic alone gives a contradiction in the relaxed linear system. The replay checks the eliminated selector rows exactly. The [392-row obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/6d677e9cd29d30738965abb929f0cea71f115764/abstract-concepts/septenary39-asymmetric-repeated-first-scale-sixteen-on-392.md) instead uses one forced profile and one prime.

## Archive connections

- [July Macaulay conjugate-pair parity](https://github.com/eliottcassidy2000/math/blob/649e08226379fb13f541bfcb80e5dfa1b1428c5e/01-canon/theorems/THM-2947-conjugate-pair-corank-parity-and-one-minor-resultant-gate.md): a nonzero 35-minor plus the independent even-rank rule forces full rank. Here two independent constraints also become decisive only on their common integer domain.
- [June trace/norm shadow carriers](https://github.com/eliottcassidy2000/math/blob/721895edb272791747889cd8802a729486d60e9b/07-reflections/rational-shadow-carriers-s635.md): two individually lossy shadows retain a hidden unordered pair jointly. Here the shared datum is not the bank itself but the labels selecting its orbit profiles.
- [September two-place Collatz rank obstruction](https://github.com/eliottcassidy2000/math/blob/13a203714934ddd2ceb04f9d6267bba51f6bc99d/01-canon/theorems/THM-4483-forced-charges-two-place-ranks.md): the real height and 2-adic orbit constraints apply to one rank function, not separately selectable ranks. Our mod-3 and mod-2/mod-5 tests likewise must use common selectors; this is a methodological analogy, not a Collatz claim.

## Standalone JavaScript replay

```js



const V=[1,2,3,4,5,6,7], T=[];
const dot=(x,y)=>{let z=x&y;z^=z>>2;z^=z>>1;return z&1;};
const idx=A=>A.reduce((n,x)=>n|1<<(x-1),0);
for(const a of V)for(const b of V)for(const c of V)if(a<b&&b<c)T.push([a,b,c]);
const ID=new Map(T.map((S,i)=>[idx(S),i]));
const desired=new Uint8Array(35*35).fill(1);
for(const [j,S] of T.entries()){
 if(!(S[0]^S[1]^S[2])){
  const u=V.find(x=>S.every(y=>!dot(x,y)));
  for(const [k,R] of T.entries())if(!R.includes(u)&&!(R[0]^R[1]^R[2]))desired[35*j+k]++;
 }else{
  const L=Array.from({length:4},()=>[]);
  for(const v of V)L[S.filter(i=>!dot(i,v)).length].push(v);
  desired[35*j+ID.get(idx(L[2]))]++;
  for(const a of L[1])for(const b of L[1])if(a<b)desired[35*j+ID.get(idx([L[0][0],a,b]))]++;
 }
}

const perms=[];function perm(R,A){if(!A.length){perms.push(R);return;}for(const x of A)perm([...R,x],A.filter(y=>y!==x));}perm([],V);
const cells=P=>T.map((S,j)=>35*j+ID.get(idx(S.map(x=>P[x-1]))));

const bas=perms.filter(P=>V.every(i=>((i&1?P[0]:0)^(i&2?P[1]:0)^(i&4?P[3]:0))===P[i-1]));
const GA=bas.map(P=>[V.map(i=>P.indexOf(i)+1),V.map(x=>V.find(y=>V.every(z=>dot(y,P[z-1])===dot(x,z))))]);

const act=(P,[gi,gt])=>gi.map(i=>gt[P[i-1]-1]);
const cact=(i,[gi,gt])=>{
 const h=V.map(x=>gi.indexOf(x)+1);
 return 35*ID.get(idx(T[Math.floor(i/35)].map(x=>h[x-1])))+ID.get(idx(T[i%35].map(x=>gt[x-1])));
};
const g=V.map(x=>(x&1?2:0)^(x&2?4:0)^(x&4?3:0));

const compose=(u,w)=>w.map(j=>u[j-1]);
const powers=[g];while(powers.length<7)powers.push(compose(g,powers.at(-1)));
const norm=GA.filter(([hInv])=>{const h=V.map(i=>hInv.indexOf(i)+1);const c=compose(h,compose(g,hInv)).join();return powers.some(u=>u.join()===c);});
const rowRep=[],SEEN=new Set();
for(let i=0;i<1225;i++)if(!SEEN.has(i)){rowRep.push(i);for(const a of norm)SEEN.add(cact(i,a));}
const RE=new Map(rowRep.map((j,i)=>[j,i]));const seen=new Set(),B=[];
for(const P of perms)if(!seen.has(P.join())){
 const orbit=[...new Map(norm.map(a=>{const q=act(P,a);return[q.join(),q];})).values()];
 orbit.forEach(q=>seen.add(q.join()));
 const col=Array(rowRep.length).fill(0);for(const q of orbit)for(const j of cells(q))if(RE.has(j))col[RE.get(j)]++;
 B.push({key:P.join(""),P,orbit,col});
}
const TT=rowRep.map(j=>desired[j]),XX=B.map(x=>[x.orbit.length,x.col]);

function bound(U,d){
const p=1009,n=U.length,A=TT.map((y,i)=>U.map(j=>XX[j][1][i]).concat(d*y));
const cap=U.map(j=>TT.reduce((m,y,i)=>XX[j][1][i]?Math.min(m,Math.floor(d*y/XX[j][1][i])):m,1008));
const mod=x=>(x%p+p)%p, iv=x=>{let y=1;while(x*y%p!==1)y++;return y;};
const piv=[],free=[];let r=0;
for(const j of cap.map((_,i)=>i).sort((i,j)=>cap[j]-cap[i])){
const e=A.findIndex((b,k)=>k>=r&&b[j]);if(e<0){free.push(j);continue;}
[A[r],A[e]]=[A[e],A[r]];const y=iv(A[r][j]);A[r]=A[r].map(x=>x*y%p);
for(let i=0;i<A.length;i++)if(i!==r&&A[i][j]){const t=A[i][j];A[i]=A[i].map((x,k)=>mod(x-t*A[r][k]));}
piv.push(j);r++;
}
if(A.slice(r).some(b=>b[n]))return {nodes:0,hits:[]};
free.sort((a,b)=>cap[b]-cap[a]);const F=free.length;
const M=(1n<<BigInt(p))-1n, bit=Array.from({length:p},(_,x)=>1n<<BigInt(x));
const ok=Array.from({length:F+1},()=>Array(r).fill(0n));
for(let i=0;i<r;i++)ok[F][i]=(1n<<BigInt(cap[piv[i]]+1))-1n;
for(let k=F-1;k>=0;k--)for(let i=0;i<r;i++){
 const y=ok[k+1][i],a=A[i][free[k]];let s=0n;
 for(let h=0;h<=cap[free[k]];h++){const j=BigInt(a*h%p);s|=((y<<j)|(y>>BigInt(p-Number(j))))&M;}
 ok[k][i]=s;
}
const x=Array(n).fill(0), v=A.slice(0,r).map(b=>b[n]);let nodes=0;
function f(k){
 nodes++;
 for(let i=0;i<r;i++)if(!(ok[k][i]&bit[mod(v[i])]))return null;
 if(k===F){for(let i=0;i<r;i++)x[piv[i]]=mod(v[i]);if(TT.every((a,i)=>d*a===U.reduce((s,u,k)=>s+x[k]*XX[u][1][i],0)))hits.push(x.slice());return null;}
 const j=free[k],sv=v.slice();
 for(let h=0;h<=cap[j];h++){x[j]=h;const w=f(k+1);if(w)return w;for(let i=0;i<r;i++)v[i]-=A[i][j];}
 for(let i=0;i<r;i++)v[i]=sv[i];return null;
}
const hits=[];f(0);return {nodes,hits,r,F};
}


const K=["1342756","2143576","1234657","1235476","1254637","1275463","1367452"];
const P=new Set(K.flatMap(k=>GA.map(g=>act([...k].map(Number),g).join(""))));
const U=B.map((_,i)=>i).filter(i=>P.has(B[i].key));
for(const j of U)XX[j][1]=XX[j][1].map(x=>x*21/XX[j][0]);

const C=U.flatMap(j=>B[j].orbit).sort((a,b)=>a.join("").localeCompare(b.join("")));
const lookup=new Map(C.map((q,i)=>[q.join(""),i]));
const eq=Array.from(desired,t=>[]);for(const [i,q] of C.entries())for(const j of cells(q))eq[j].push(i);
const tabs=new Map();
for(const a of GA){const z=U.map(j=>B[j].orbit.map(q=>lookup.get(act(q,a).join(""))).sort((x,y)=>x-y));tabs.set(JSON.stringify(z),z);}
const table=[...tabs.values()];
function solve(d,p,hh){
 const n=C.length+(hh.length===2?table.length:0),piv=new Map(); const inv=Array.from({length:p},(_,h)=>h?Array.from({length:p},(_,z)=>z).find(z=>z*h%p===1):0);
 const allEq=eq.map((S,i)=>[S,d*desired[i],-1,0]);
 for(const [k,tab] of table.entries())for(const [i,S] of tab.entries())allEq.push([S,hh[0][i],C.length+k,hh.length===2?hh[0][i]-hh[1][i]:0]);
 for(const [i,[S,d,j0,t]] of allEq.entries()){
  const R=new Int32Array(n+1);for(const j of S)R[j]=1;if(t)R[j0]=(t%p+p)%p;R[n]=d%p;
  for(let j=0;j<=n;j++)if(R[j]){
   if(j===n)return [p,piv.size,false,i];
   const b=piv.get(j),h=R[j];
   if(!b){const k=inv[h];for(let u=j;u<=n;u++)R[u]=R[u]*k%p;piv.set(j,R);break;}
   for(let u=j;u<=n;u++)R[u]=(R[u]+p*p-h*b[u])%p;
  }
 }
 const res=[];for(let j=n-1;j>=C.length;j--){const r=piv.get(j);res.push(r?[j-C.length,r[n],Array.from(r.slice(j+1,n))]:[j-C.length]);}
 return [p,piv.size,true,res];
}

const failures=[1,2,3,4,6,8,11];
for(const d of failures)if(bound(U,21*d).hits.length)throw Error("projection");
const H=d=>bound(U,21*d).hits;
if(H(5).length!==1||H(7).length!==2||H(9).length!==1||H(10).length!==2||table.length!==8)throw Error("profile count");
const r5=solve(5,2,H(5)),r7a=solve(7,3,H(7)),r7b=solve(7,2,H(7)),
 r9=solve(9,2,H(9)),r10a=solve(10,3,H(10)),r10b=solve(10,5,H(10));
function everyFixed(r,x){return r[2]&&r[3].length===8&&r[3].every((a,k)=>a[0]===7-k&&a[1]===x&&a[2].every(t=>t===0));}
function sumTest(r,x){return r[2]&&r[3].length===8&&r[3].slice(0,7).every(a=>a.length===1)&&r[3][7][1]===x&&r[3][7][2].length===7&&r[3][7][2].every(t=>t===1);}
if(r5[2]||r9[2]||!everyFixed(r7a,1)||!sumTest(r7b,1)||!everyFixed(r10a,0)||!sumTest(r10b,1))throw Error("modular certificates");
const seed=H(12).find(h=>h.every((x,i)=>x%XX[U[i]][0]===0));if(!seed)throw Error("seed integrality");
const counts=Array(1225).fill(0);
for(let i=0;i<U.length;i++)for(const q of B[U[i]].orbit)for(const j of cells(q))counts[j]+=seed[i]/XX[U[i]][0];
if(counts.some((x,j)=>x!==12*desired[j]))throw Error("seed verification");
console.log({r5,r7a,r7b,r9,r10a,r10b});

```
