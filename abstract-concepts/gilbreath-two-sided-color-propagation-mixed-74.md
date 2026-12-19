# Two-sided color propagation reduces the valid mixed Gilbreath certificate to 74 reads

On the 8,192-half-gap panel from prime 3, with cap 36 and the measured mod-8 fold colors, **23 prime anchors and 51 exact half-gaps** suffice for the directed allowance test. The optimum is **74** in the mixed read model after fixing the interval pass below (16 shallow rows, ten paired sweeps). The baseline [136-read exact optimizer](https://github.com/eliottcassidy2000/abstract-structures/blob/6a07512b5b7d7e1e23ab7fa35a1c2abd01884ae1/abstract-concepts/gilbreath-mixed-prime-anchor-gap-read-budget.md) used the common source cap and least positive representatives. Here there is **no two-row substitution**; this is independent of the withdrawn 57-read calculation.

## Safe interval information from the first sixteen rows

Initialize every cell's lower and upper endpoints to the smallest and largest entries of its measured class in [0,36]. At a gate x,y→z, the color allows a sign when its signed residue difference equals the child color. For the allowed sign x−y=z, project the equation onto each interval:

    x in [L_y+L_z, U_y+U_z]
    y in [L_x−U_z, U_x−L_z]
    z in [L_x−U_y, U_x−L_y].

For y−x=z swap x,y. Reject an orientation only if the projected child interval cannot meet its current interval. If both signs survive, take the interval hull of the two possibilities for each coordinate. Every true value survives every update, including if a site participates in multiple gates. These arithmetic bounds preserve the canonical spacing. Sweep the gates front-to-back and then back-to-front, ten times, through depth 16. Enforce positivity of source gaps at the end. This gives named source intervals [L_i,U_i] using no full gap or prime reads. The directed wall allowances A_i are computed as before from all measured colors, with no shortcuts.

## Why lower bounds matter for a sum read

Write g_i=L_i+8q_i in each tightened source interval, with quotient cap C_i=(U_i−L_i)/8 and required bound B_i=A_i−floor(L_i/8). An anchored block fixes the sum of the q_i. Every forced increase in the **lower** part L_i reduces what remains available to another gap in the same block. After subtracting the exact rows read in the block, a remaining site has worst-case quotient min(C_i, residual total); this maximum is attainable in the independent-interval relaxation. The threshold-and-histogram block optimizer and the shortest-path segmentation now apply with these new baselines. The unanchored suffix is certified by reading each of its remaining mandatory gaps. The replay checks that all true source values lie in their derived intervals and meet the reverse allowances, and computes the exact 74-read schedule size. This does not claim optimality over other interval passes, nor a derivation of the interior colors from primes.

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
 let changes=[];
 for(let k=0;k<passes;k++){let n=0;for(let t=1;t<=depth;t++)n+=sweep(t);for(let t=depth;t>=1;t--)n+=sweep(t);changes.push(n);if(!n)break;}
 return {U,L,changes};
}
function mixed(a,A,L,U,variant=false){
const q=Int8Array.from(a,(x,i)=>(x-L[i])/8),B=Int16Array.from(a,(x,i)=>A[i]-(L[i]>>3));
const req=Uint8Array.from(a,(x,i)=>Number((U[i]>>3)>A[i]));
const n=req.lastIndexOf(1)+1,M=variant?a.length:n;
const dp=new Int16Array(M+1).fill(30000),back=new Int32Array(M+1);dp[0]=0;
let answer=30000,end=-1;
const cumulative=new Int16Array(M+1);for(let i=M-1;i>=0;i--)cumulative[i]=cumulative[i+1]+req[i];
for(let i=0;i<=M;i++){
 if(dp[i]+cumulative[i]<answer){answer=dp[i]+cumulative[i];end=i;}
 if(i===M)break;
 const cnt=new Int32Array(5),forced=new Int32Array(4),sum=new Int32Array(4),left=new Int32Array(20);
 let total=0,all=0;
 for(let j=i;j<M;j++){
  const x=q[j],b=B[j],need=req[j];total+=x;cnt[x]++;all+=need;
  for(let h=0;h<4;h++){
   if(need&&b<h){forced[h]++;sum[h]+=x;left[5*h+x]++;}
  }
  let best=all;
  for(let h=0;h<4;h++){
   let load=total-sum[h]-h,reads=forced[h];
   for(let x=4;x&&load>0;x--){
    const take=Math.min(cnt[x]-left[5*h+x],Math.ceil(load/x));load-=take*x;reads+=take;
   }
   if(load<=0&&reads<best)best=reads;
  }
  if(dp[i]+best+1<dp[j+1]){dp[j+1]=dp[i]+best+1;back[j+1]=i;}
 }
}
let cuts=[end];while(cuts[0]>0)cuts.unshift(back[cuts[0]]);
return {answer,end,anchors:cuts.length-1,gaps:answer-(cuts.length-1),n,last:cuts.slice(-10)};
}
const {c,a,A}=raw();
const {U,L}=tighten(c,16,10);
for(let i=0;i<a.length;i++)L[0][i]=Math.max(L[0][i],(a[i]&7)||8);
if(a.some((x,i)=>L[0][i]>x||U[0][i]<x||(x>>3)>A[i]))throw Error("invalid source interval or allowance");
const z=mixed(a,A,L[0],U[0]);
if(z.answer!==74||z.anchors!==23||z.gaps!==51||z.end!==4011)throw Error(JSON.stringify(z));
```
