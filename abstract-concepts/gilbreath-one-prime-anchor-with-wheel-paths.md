# One exact prime anchor certifies the measured Gilbreath panel with a small-prime wheel

On the same **8,192** half-gaps, supply the measured mod-8 colors, the common cap 36, and starting prime 3. The original one-row directed wall allowances, [positive source interval closure](https://github.com/eliottcassidy2000/math/blob/4d29655a078637805eb4ca12fd3144eeae93c32c/research/gauss-gilbreath-positive-source-closure-73-reads.md), and a **joint wheel test inside the anchored block** suffice with one additional exact prime value: **38,851 at boundary index 4,091** (index zero is prime 3). No exact gap values are needed. The wheel uses the odd primes up through 29. This is a one-read witness with the colors and cap supplied; it is not a zero-read exclusion or a proof of Gilbreath.

The distinction from [wheel tightening followed by independent anchor pricing](https://github.com/eliottcassidy2000/math/blob/fdd29d181e82fc44ddb57d7df6328ec6bd72fe3a/research/gilbreath-prime-wheel-source-closure-71-reads.md) is to keep the wheel inside the anchored sum test. The two forms of information constrain the same tentative partial sums. Marginalizing each separately can discard that interaction.

## Certificate

Compute the original reverse allowance A_i for floor(g_i/8), without contracting two-row diamonds. Close the signed interval gates in the first 16 rows to a fixed point with positive source lower bounds. This gives g_i=L_i+8 q_i, 0≤q_i≤(U_i−L_i)/8. Any source beyond the anchor already meets its wall allowance at the capped upper endpoint. Before the anchor, the measured prime 38,851 fixes the final sum of q_i. For each tentative cumulative sum s after source i, the candidate prime is

    3 + 2 Σ_(j≤i) L_j + 16s.

Reject a state if this integer is divisible by any wheel prime, except equality to the divisor itself. Carry only feasible paths from starting sum zero. Then discard states that cannot reach the anchored final sum, working backwards. Check every surviving transition against A_i. Every true source path satisfies the interval, anchor, and divisibility constraints, so this proves that all its increments meet the directed wall allowances. No primality test of a candidate number beyond the named wheel, no consecutivity assumption in the path search, and no exact gap observation is used. The usual replay computes the measured colors and verifies the real tape only to supply and audit the test instance.

The complete replay follows. The queue of interval sweeps is deliberately ordinary and reruns until no endpoint changes; the prefix search retains exact integer totals, not a CRT surrogate. Primality still has to supply the underlying folded residues and cap for a general theorem.

```js
function raw(K=8192){
const sv=new Uint8Array(85000),p=[];for(let n=2;p.length<K+2;n++)if(!sv[n]){p.push(n);for(let j=n*n;j<sv.length;j+=n)sv[j]=1;}
const a=Int16Array.from(p.slice(2).map((x,i)=>(x-p[i+1])/2)),c=[Uint8Array.from(a,x=>x&7)],b=a.slice();
for(let t=1;t<K;t++){const row=new Uint8Array(K-t);for(let i=0;i<K-t;i++){b[i]=Math.abs(b[i]-b[i+1]);row[i]=b[i]&7;}c.push(row);}
const inf=30000,A=new Int16Array(K).fill(inf);
for(let t=K-1;t>=1;t--){
 const r=c[t],s=c[t-1];A[0]=Math.min(A[0],Math.floor((1-r[0])/8));let prev=inf;
 for(let i=0;i<r.length;i++){
  const z=A[i],l=s[i],u=s[i+1],v=r[i];
  A[i]=Math.min(prev,((l-u)&7)===v?z+(v+u-l)/8:inf);
  prev=((u-l)&7)===v?z+(v+l-u)/8:inf;
 }
 A[r.length]=prev;
}
return {c:c.slice(0,129),a,A};
}
function tighten(C,depth,passes){
 const U=C.slice(0,depth+1).map(row=>Int16Array.from(row,c=>36-((36-c)&7))),
       L=C.slice(0,depth+1).map(row=>Int16Array.from(row));
 function sweep(t){
 const A=L[t-1],B=U[t-1],D=L[t],E=U[t],x=C[t-1],y=C[t];let n=0;
 for(let i=0;i<y.length;i++){
  const j=i+1,c=y[i],a=A[i],b=B[i],u=A[j],v=B[j],d=D[i],e=E[i];
  const plus=((x[i]-x[j])&7)===c&&Math.max(d,a-v)<=Math.min(e,b-u),
      minus=((x[j]-x[i])&7)===c&&Math.max(d,u-b)<=Math.min(e,v-a);
  if(!plus&&!minus)throw Error("empty gate");
  let lo,hi;
  lo=Math.max(a,Math.min(plus?u+d:99,minus?u-e:99));hi=Math.min(b,Math.max(plus?v+e:-99,minus?v-d:-99));
  if(lo!==a||hi!==b){A[i]=lo;B[i]=hi;n++;}
  lo=Math.max(u,Math.min(plus?a-e:99,minus?a+d:99));hi=Math.min(v,Math.max(plus?b-d:-99,minus?b+e:-99));
  if(lo!==u||hi!==v){A[j]=lo;B[j]=hi;n++;}
  lo=Math.max(d,Math.min(plus?a-v:99,minus?u-b:99));hi=Math.min(e,Math.max(plus?b-u:-99,minus?v-a:-99));
  if(lo!==d||hi!==e){D[i]=lo;E[i]=hi;n++;}
 }return n;
 }
 for(let i=0;i<C[0].length;i++)if(L[0][i]===0)L[0][i]=8;
 let changes=[];
 for(let k=0;k<passes;k++){let n=0;for(let t=1;t<=depth;t++)n+=sweep(t);for(let t=depth;t>=1;t--)n+=sweep(t);changes.push(n);if(!n)break;}
 return {U,L,changes};
}
function verify(W,anchors,reads,primes=[3,5,7,11,13]){
const {P,L,cap,q,B,req,first}=W,n=req.lastIndexOf(1)+1,lo=[0],hi=[0];
for(let i=0;i<L.length;i++){lo.push(lo[i]+L[i]);hi.push(hi[i]+(reads.has(i)?q[i]:cap[i]));}
for(let k=0;k<anchors.length;k++){
 const l=anchors[k],anch=k+1<anchors.length,r=anch?anchors[k+1]:n;
 if(l>=r||!req.slice(l,r).some((x,j)=>x&&!reads.has(l+j)))continue;
 const M=anch?((P[r]-P[l])/2-(lo[r]-lo[l]))/8:hi[r]-hi[l],len=r-l;
 if(M<0||!Number.isInteger(M))throw Error("sum");
 const S=5*(M+1),F=Array(len+1);F[0]=new Uint8Array(S);F[0][0]=1;
 function ok(i,v,w,s){const p=P[l]+2*(lo[i+1]-lo[l])+16*s;
   return primes.every(d=>p===d||p%d!==0)&&(!first||i===l||(Math.abs(L[i]+8*v-L[i-1]-8*w)&7)===first[i-1]);
 }
 for(let j=0;j<len;j++){
  const i=l+j,f=F[j],g=new Uint8Array(S);
  const a=reads.has(i)?q[i]:0,b=reads.has(i)?q[i]:cap[i];
  for(let s=0;s<=M;s++)for(let w=0;w<5;w++)if(f[5*s+w])
    for(let v=a;v<=b&&s+v<=M;v++)if(ok(i,v,w,s+v))g[5*(s+v)+v]=1;
  F[j+1]=g;
 }
 let next=new Uint8Array(S);
 for(let s=anch?M:0;s<=M;s++)next.fill(1,5*s,5*s+5);
 for(let j=len-1;j>=0;j--){
  const i=l+j,f=F[j],out=new Uint8Array(S);
  const a=reads.has(i)?q[i]:0,b=reads.has(i)?q[i]:cap[i];
  for(let s=0;s<=M;s++)for(let w=0;w<5;w++)if(f[5*s+w])
   for(let v=a;v<=b&&s+v<=M;v++)if(next[5*(s+v)+v]&&ok(i,v,w,s+v)){
     if(!reads.has(i)&&req[i]&&v>B[i])return false;out[5*s+w]=1;
   }
  next=out;
 }
 if(!next[0])throw Error("no actual tape");
}
return true;
}
const {a,c,A}=raw();const {L,U,changes}=tighten(c,16,500);
if(changes.at(-1)!==0)throw Error("closure not reached");
const P=[3];for(const g of a)P.push(P.at(-1)+2*g);
const cap=Int8Array.from(a,(x,i)=>(U[0][i]-L[0][i])/8),q=Int8Array.from(a,(x,i)=>(x-L[0][i])/8),
 B=Int16Array.from(a,(x,i)=>A[i]-(L[0][i]>>3)),req=Uint8Array.from(a,(x,i)=>Number((U[0][i]>>3)>A[i]));
if(a.some((x,i)=>x<L[0][i]||x>U[0][i]||(x>>3)>A[i]))throw Error("invalid interval or allowance");
const ps=[3,5,7,11,13,17,19,23,29],W={P,L:L[0],cap,q,B,req};
if(req.lastIndexOf(1)!==4090||P[4091]!==38851||!verify(W,[0,4091],new Set,ps))throw Error("anchor witness");

```
