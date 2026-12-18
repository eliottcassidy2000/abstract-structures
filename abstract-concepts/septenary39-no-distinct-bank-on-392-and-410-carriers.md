# Averaging preserves orbit occupancies, not distinct lifts

**Exact finite exclusion.** Neither of the [named target-specific 392- and 410-row carriers](https://github.com/eliottcassidy2000/math/blob/0c9f2a7768158a8971ace5d8bd5fd9d37ce59efd/research/septenary39-target-specific-carrier-392-and-first-seed-twelve.md) has any positive distinct-row (dD) bank, even if the proposed bank itself has no symmetry. This concerns exactly the two carriers in the [repeated-row semigroup calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/1a3e99caefdd1f21a110dfd377d6670e7862fb81/abstract-concepts/septenary39-order21-exact-conductors-on-392-and-410-carriers.md), not other carriers of the same cardinalities or the global width-39 problem.

**Proof and lost mark.** Let (H) be the order-21 Singer normalizer. For any distinct bank and each permutation orbit (O), let (t_O) be the number selected, so (0\le t_O\le |O|). Summing all 21 translates gives coefficient ((21/|O|)t_O) on every row in (O). Thus the named incidence columns (c_O) satisfy the exact quotient equation
```
sum_O (21/|O|) t_O c_O = 21 d D.
```
Only quotient cell representatives are required here, as both sides are invariant. The stabilizer multiplier and the cap are essential; the earlier multiset semigroup loses them. Counting rows gives (39d\le N), hence (d\le10) for either carrier. Modular elimination modulo 1009 enumerates all possible bounded occupancy vectors: it is a relaxation during pruning, and each leaf is checked over the integers. The 392 carrier has no vector. The 410 carrier has exactly one, at scale five.

To lift that vector, force its 25 full-orbit rows, leaving 385 binary selection variables. Impose all named transport equations and the individual orbit totals modulo two. The matrix has rank 371, and the system is consistent; its 14-dimensional affine solution space enumerates exactly 16,384 possible binary candidates. Lift each coordinate as 0 or 1 and check the original integer equations, including the orbit totals. None survives. This isolates a parity-to-integer failure after the averaged count succeeds. It complements the [global distinct-bank cutoff](https://github.com/eliottcassidy2000/math/blob/7cc686f9f3531dde1d3fedb1df72081b3cc97520/research/septenary39-distinct-scale-forty-and-universal-upper.md) rather than improving that global upper bound.

## Archive connections

- [March tournament independent-set colouring](https://github.com/eliottcassidy2000/math/blob/3f5ab0a26cc0669a8c435ae72f7fad995469d43a/04-computation/ehrhart_independence_test.py): binary support and dilation are different operations. The old script's proposed general Ehrhart identity is already false on a single edge at dilation two: the integer point (1,1) is not a colouring of an independent set. Here too an integer point in an averaged box need not encode a legal binary support.
- [July lonely-runner shifted ruler](https://github.com/eliottcassidy2000/math/blob/b60be7a11638e3a4fb0e5bfd0b6180b787b7557f/05-knowledge/hypotheses/HYP-3953-hpartA-c-averaged-ruler-fubini.md): the elementary phase average kills Fourier terms with nonzero total frequency, but a physical ruler hit still needs its phase. Summing 21 translates kills the corresponding noninvariant information here, so the exact orbit-total vector is only the entrance to the lift.
- [September Collatz first-landing multiplicity](https://github.com/eliottcassidy2000/math/blob/1ad2808516b37550a1fa8125e2fc719182c637b2/01-canon/theorems/THM-4506-landing-multiplicity-exact-worst-case-and-recursion-saturation.md): a shell gives a bound on the size of a first-hit fibre but not the frequency of such fibres along an actual orbit. Likewise the caps here come from orbit cardinalities; only the final check determines whether those occupancies share a single set of named rows.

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
const cap=U.map(j=>TT.reduce((m,y,i)=>XX[j][1][i]?Math.min(m,Math.floor(d*y/XX[j][1][i])):m,XX[j][0]));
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

const check=(U,hit,d)=>{
 const rhs=Array.from(desired,t=>d*t).concat(hit.map((w,i)=>w===B[U[i]].orbit.length?0:w));
 const vars=[],forced=[];
 for(let i=0;i<U.length;i++)for(const q of B[U[i]].orbit){
  if(hit[i]===B[U[i]].orbit.length){forced.push(q);for(const j of cells(q))rhs[j]--;}
  else if(hit[i])vars.push({q,C:cells(q).concat(1225+i)});
 }
 const piv=new Map(),ker=[];
 for(const [i,{C}] of vars.entries()){
  let v=C.reduce((r,j)=>r|(1n<<BigInt(j)),0n),x=1n<<BigInt(i);
  while(v){const p=v&-v;if(!piv.has(p)){piv.set(p,[v,x]);break;}const [w,y]=piv.get(p);v^=w;x^=y;}
  if(!v)ker.push(x);
 }
 let v=rhs.reduce((a,n,i)=>a|(BigInt(n&1)<<BigInt(i)),0n),x=0n;
 while(v){const p=v&-v;if(!piv.has(p))return {rank:piv.size,ker:ker.length,count:0};const [w,y]=piv.get(p);v^=w;x^=y;}
 let count=0,first=null,hist={},wbits=vars.map((_,i)=>1n<<BigInt(i));
 function scan(k,z){
  if(k<ker.length){scan(k+1,z);scan(k+1,z^ker[k]);return;}
  const out=new Int16Array(rhs.length),chosen=[];
  for(let i=0;i<vars.length;i++)if(z&wbits[i]){chosen.push(vars[i].q.join(""));for(const j of vars[i].C)out[j]++;}
  const bad=rhs.reduce((s,w,j)=>s+(w!==out[j]),0);hist[bad]=(hist[bad]??0)+1;
  if(!bad){count++;first??=forced.map(q=>q.join("")).concat(chosen);}
 }
 scan(0,x);return {rank:piv.size,ker:ker.length,count,first,hist};
};
const box=[
[410,["1342756","2143576","1234657","1235476","1254637","1275463","1367452"]],
[392,["2143576","1234657","1275463","1543276","1237654","1247356","1256437","1367452"]]];
const out=[];
for(const [N,K] of box){
 const P=new Set(K.flatMap(k=>GA.map(g=>act([...k].map(Number),g).join(""))));if(P.size!==N)throw Error("carrier");
 const U=B.map((_,i)=>i).filter(i=>P.has(B[i].key)), old=U.map(j=>XX[j][1]);
 if(U.some(j=>B[j].orbit.some(q=>!P.has(q.join("")))))throw Error("carrier not invariant");
 for(const j of U)XX[j][1]=XX[j][1].map(x=>x*21/XX[j][0]);
 const survives=[];
 for(let d=1;d<=Math.floor(N/39);d++)for(const h of bound(U,21*d).hits)survives.push([d,h]);
 if(N===392&&survives.length||N===410&&(survives.length!==1||survives[0][0]!==5))throw Error("projection");
 const checks=survives.map(([d,h])=>check(U,h,d));
 if(N===410&&(checks[0].count||checks[0].rank!==371||checks[0].ker!==14||Math.min(...Object.keys(checks[0].hist).map(Number))!==621))throw Error("lift");
 U.forEach((j,i)=>XX[j][1]=old[i]);
 out.push({N,profiles:survives,checks:checks.map(({count,rank,ker,hist})=>({count,rank,ker,leastWrong:Math.min(...Object.keys(hist).map(Number))}))});
}
console.log(out);

```
