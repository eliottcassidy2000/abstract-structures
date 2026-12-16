# Exact coordinate crop for a 24-read bank with a fresh XOR reserve

Keep the original fourteen reads on the T=1373 minus board. Among ten fresh distinct products giving distance five and containing a nondegenerate XOR triangle entirely within the fresh reads, the least possible largest fresh coordinate is **17,023,242,609**. At that crop the least possible largest fresh product is **285,062,290,626,636,442,953**. The coordinate cap is notably the same as [without the reserve in nine fresh reads](https://github.com/eliottcassidy2000/abstract-structures/blob/d09fac4815fba8bcd062be1da4de18be3f212648/abstract-concepts/collatz-nine-displaced-repair-exact-coordinate-crop.md). The product differs. Neither claim crops the fourteen original reads.

The [24-read product sweep](https://github.com/eliottcassidy2000/abstract-structures/blob/5f533e2c972755bf8030931510b8eab5af103217/abstract-concepts/collatz-free-xor-reserve-exact-physical-product-cap.md) gives the search reduction: every valid reserve finishes exactly two of the first nine twin labels, and the seven other reads cover the remaining seven labels twice. Retain the 27 full pair deficits as well. Ignoring factors and allowing reuse, remove full word **792326** from the entire bank under R², including reserve roles. The search then fails for every eligible reserve. This is a necessary-word certificate for all actual 24-read banks up to coordinate R; merely fixing a particular solution would not suffice.

That word appears on exactly one interval, [285062290626636442755,285062290626636443246]. Its deficit mask is the same critical strip already completely factored and recursively Lucas-certified in the linked nine-read coordinate proof. There it has **no fresh products** with both factors at most R−1. Thus R is necessary here too. At R any new physical product in that strip must be a multiple of R, because at least one coordinate has to equal R. The interval is much shorter than R and contains exactly one multiple, **16745475417 × R = 285062290626636442953**. That forces the product bound at the optimal side. [Littlewood's 24-read bank at the relaxed product ceiling](https://github.com/eliottcassidy2000/math/blob/c8bb9e7b017d532c96cc163728edcd94d85be8c5/research/littlewood-collatz-fresh-product-floor-versus-factor-side.md) attains both coordinates of this lexicographic optimum and verifies all 190 distances.

The replay below establishes the **new** necessary full-word claim and checks the strip alignment. It uses the cited proofs for certified factor exclusion and attainment.

```js
const a=[164n,184n,84n,124n,94n,144n,104n,129n,59n,64n], w=[1,2,1,1,2,1,2,2,2,1];
const v=6144n*1373n+1n,U=2124n*v-895n,N=U*v;
const mod=(x,p)=>(x%p+p)%p;
const M=a.map(c=>(c*N-mod(c*1229n-4n*1227n,6144n))/4n); M.push(...M.map(x=>x+12n));
const denom=4n, B=U*U, bit=P=>M.reduce((s,m,i)=>s|(Number(P/m&1n)<<i),0);
const L=[1n,B+1n]; for(const m of M)for(let h=1n;h*m<=B;h++)L.push(h*m);
const F=[...new Set(L)].sort((i,j)=>i<j?-1:i>j?1:0), C=new Map(), intervals=[];
for(let i=0;i+1<F.length;i++){
const lo=F[i],hi=F[i+1]-1n;
if(hi<1n)continue; const b=bit(lo); intervals.push({b,lo,hi});
}
const base=[[3612,0],[4032,0],[5704,0],[6016,-376],[6136,0],[6192,-387],[7176,0],[7224,0],[7316,0],[7316,-165],[7488,0],[7544,0],[7708,0],[7708,25]].map(([y,d])=>BigInt(y)*N/4n+BigInt(d));
const W=base.map(bit),E=[];
for(let i=0;i<20;i++)for(let j=0;j<i;j++){let h=W.filter(b=>((b>>i^b>>j)&1)).length;if(h<5)E.push([i,j,h]);}
const sup=(b,E)=>E.reduce((m,[i,j,h],k)=>m|(((b>>i^b>>j)&1)<<k),0);
const size=x=>{let k=0;for(;x;x&=x-1)k++;return k};

const full=[];
for(const o of intervals){const old=(o.b^(o.b>>10))&511;if(size(old)===2)full.push({...o,old,m:sup(o.b,E),e:[...Array(9).keys()].filter(i=>old>>i&1)});}
const u0=(1<<E.length)-1,v0=E.reduce((m,e,k)=>m|(e[2]===3?1<<k:0),0);
function opt(cap,T,skip){
const D=full.filter(o=>o.lo<=cap&&!skip.has(o.b)),memo=new Set(),by=Array.from({length:9},(_,i)=>D.map((o,j)=>o.old>>i&1?j:-1).filter(j=>j>=0));
function go(X,Y,u,v){
if(X===511)return u?null:[];
const key=[X,Y,u,v].join(",");if(memo.has(key))return null;
let A=null,k=-1;
for(let i=0;i<9;i++)if(!(X>>i&1)){
 const L=by[i].filter(j=>!(D[j].old&X));if(!L.length)return null;
 let n=L.length*(Y>>i&1?1:L.length);
 if(A===null||n<A.length*(Y>>k&1?1:A.length)){A=L;k=i;}
}
const one=(j,x,y,u,v)=>{const m=D[j].old, n=D[j].m;return [x|(y&m),y|m,(u&~n)|(v&n),v&~n];};
for(let z=0;z<A.length;z++){
const j=A[z],V=one(j,X,Y,u,v);
if(Y>>k&1){const w=go(...V);if(w)return [j,...w];}
else for(let zz=z;zz<A.length;zz++){const l=A[zz];if(D[l].old&V[0])continue;const w=go(...one(l,...V));if(w)return [j,l,...w];}
}
memo.add(key);return null;
}
let u=u0,v=v0,mask=0;for(const o of T){const m=sup(o.b,E);[u,v]=[(u&~m)|(v&m),v&~m];mask|=(o.b^(o.b>>10))&511;}const w=go(mask,mask,u,v);return w?.map(j=>D[j])??null;
}

const first=new Map();for(const q of intervals)if(!first.has(q.b))first.set(q.b,q.lo);
const T=[];
for(const [x,u] of first)for(const [y,v] of first)if(x<y){
 const z=x^y,w=first.get(z);
 if(z<=y||w===undefined||!(x&y)||!(x&~y)||!(~x&y)||!((~x&~y)&1048575))continue;
 const n=size((x^(x>>10)|y^(y>>10))&511);
 if(n>2)throw Error('three repaired twins');
 if(n===2)T.push([{b:x,lo:u},{b:y,lo:v},{b:z,lo:w}]);
}

const R=17023242609n, word=792326, P=16745475417n*R;
function go(cap,skip){for(const V of T){if(V.some(o=>o.lo>cap||skip.has(o.b)))continue;const z=opt(cap,V,skip);if(z)return V.concat(z);}return null;}
const strips=intervals.filter(x=>x.b===word);
if(strips.length!==1||strips[0].lo!==285062290626636442755n||strips[0].hi!==285062290626636443246n||
  (R-1n)**2n<strips[0].hi||strips[0].lo>P||strips[0].hi<P||strips[0].hi-strips[0].lo>=R||
  P!==285062290626636442953n||bit(P)!==word||!go(R*R,new Set())||go(R*R,new Set([word])))throw Error('mandatory strip');
```
