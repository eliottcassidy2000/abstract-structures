# Asymmetric multiset scale 15 fails on the named 392-row carrier

On the same 392-row carrier as the [exact normalizer semigroup](https://github.com/eliottcassidy2000/abstract-structures/blob/1a3e99caefdd1f21a110dfd377d6670e7862fb81/abstract-concepts/septenary39-order21-exact-conductors-on-392-and-410-carriers.md), the first positive scale is **16 even with repeated rows and no symmetry**. This settles the scale-15 case left open in [Hardy's conjugate-orbit test](https://github.com/eliottcassidy2000/math/blob/6605f5758de5c6419abd0d1b689293ed6e0b38fa/research/hardy-septenary39-conjugate-orbit-aggregate-excludes-distinct-carriers.md). The known 16D seed supplies sharpness; this is a statement about this carrier, not the general width-39 problem.

A sum over the order-21 normalizer forces integral orbit totals: the orbit parameter is the total multiplicity, not the average. The stabilizer factor is 21 divided by the orbit size. The exact quotient search has no nonnegative total vector for scales 1–14 and just one at 15. Translate the unique totals by all marked Fano automorphisms and deduplicate to 192 named orbit-total equations. Together with the transport cells these equations are **consistent modulo 2** (rank 362) but **inconsistent modulo 3**. In the replay's ordering the contradiction appears at zero-based equation 1227, just three added orbit equations after the transport cells; 347 pivots have been used at that point. The modulo-3 contradiction is to the augmented integer equations, after nonnegativity has already forced the unique quotient profile.

The linked [distinct-row audit](https://github.com/eliottcassidy2000/abstract-structures/blob/ee685399eb748c01db03cf3e874db5057ed2dcd8/abstract-concepts/septenary39-no-distinct-bank-on-392-and-410-carriers.md) has three archive connections and shows why caps and integer lifting cannot be discarded. Here the required prime changes: the parity shadow does not see the obstruction, but the ternary shadow does.

## Standalone replay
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


const K=["2143576","1234657","1275463","1543276","1237654","1247356","1256437","1367452"];
const P=new Set(K.flatMap(k=>GA.map(g=>act([...k].map(Number),g).join(""))));
const U=B.map((_,i)=>i).filter(i=>P.has(B[i].key));
for(const j of U)XX[j][1]=XX[j][1].map(x=>x*21/XX[j][0]);
for(let d=1;d<15;d++)if(bound(U,21*d).hits.length)throw Error("lower scale");
const H=bound(U,315).hits;
if(H.length!==1)throw Error("profile");
const C=U.flatMap(j=>B[j].orbit).sort((a,b)=>a.join("").localeCompare(b.join("")));
const lookup=new Map(C.map((q,i)=>[q.join(""),i])),eq=Array.from(desired,t=>[[],15*t]);
for(const [i,q] of C.entries())for(const j of cells(q))eq[j][0].push(i);
const seenO=new Map();
for(const a of GA)for(let i=0;i<U.length;i++){
 const s=B[U[i]].orbit.map(q=>lookup.get(act(q,a).join(""))).sort((x,y)=>x-y);
 if(s.includes(undefined))throw Error("not stable");
 const key=s.join(",");
 if(seenO.has(key)&&seenO.get(key)!==H[0][i])throw Error("conflicting totals");
 if(!seenO.has(key))eq.push([s,H[0][i]]);
 seenO.set(key,H[0][i]);
}
function solve(p){
 const n=C.length,piv=new Map();
 const inv=Array.from({length:p},(_,h)=>h?Array.from({length:p},(_,z)=>z).find(z=>z*h%p===1):0);
 for(const [i,[S,d]] of eq.entries()){
  const R=new Int32Array(n+1);for(const j of S)R[j]=1;R[n]=d%p;
  for(let j=0;j<=n;j++)if(R[j]){
   if(j===n)return [p,piv.size,false,i];
   const b=piv.get(j),h=R[j];
   if(!b){const k=inv[h];for(let t=j;t<=n;t++)R[t]=R[t]*k%p;piv.set(j,R);break;}
   for(let t=j;t<=n;t++)R[t]=(R[t]+p*p-h*b[t])%p;
  }
 }
 return [p,piv.size,true];
}
const r=solve(3),s=solve(2);
if(C.length!==392||seenO.size!==192||r.join()!=="3,347,false,1227"||s.join()!=="2,362,true")throw Error("bad replay");
console.log({profile:H[0],orbitTotals:seenO.size,mod3:r,mod2:s});

```
