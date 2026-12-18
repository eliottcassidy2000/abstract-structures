# The exact end of the 0110 joint height plateau

[Neményi's 38-bit forward/20-step backward census](https://github.com/eliottcassidy2000/math/blob/1fd4ef95e2c82ed3696070e8f29b7f95780b1273/research/collatz-0110-critical-height-plateau-joint-binary-ternary-census.md) leaves a plateau through height ratio 6.93. The **first exit from that finite plateau** is exactly

    135463382336292039485 / 19532051660194996987
      = 6.935440510448643… .

With a strict height cap, the old joint bank still suffices at equality; above it a new projected class appears. The first-opening witness is t=794761216642048, with m=19532051660194996987 ≥ 2^64. The witness passes the named finite tests, not necessarily longer tests or actual cycle closure.

The opening is invisible modulo 144 and 1440: its offset reads 112 and 1408, respectively, already attained by the old CRT bank. This is distinct from [the earlier raw-minimum information loss](./collatz-144-1440-offset-versus-raw-residue-test.md). Here even the named offset lacks the higher digits deciding the change.

## How the exact threshold is computed

The 20-step backward word bank, including its affine domains, is identical at caps 6.93 and 7. Monotonicity makes it identical between them. At 7, the 38-bit forward compiler adds 202 projected classes to the old 1,540. Old classes already admit every address of their residue above the imposed minimum threshold; so only the new classes need optimization.

For one new forward residue write t=u+2^38 s. Each known odd height has form x_i+a_i s, while the original minimum is m_0+m_1 s. The maximum normalized height is the maximum of these affine numerators divided by the same positive denominator. Between crossings of numerator lines, one line supplies the maximum; its ratio is monotone. A discrete minimum must be at an interval endpoint, at an allowed address just before or after a crossing, or be an infimum at infinity. Keep the admissible ternary residues of s as a circular sorted list. A predecessor/successor lookup supplies the allowed address nearest to each candidate, regardless of how far the next address lies. This avoids a search over the CRT period and optimizes both recorded clocks together.

The minimum above is attained. The forward binary address is 89187666944 mod 2^38 and the backward address is 6825507448 mod (8·3^19). The normalized height first allows the witness when the cap exceeds the stated fraction. This refines the finite plateau; it does not eliminate cycles whose heights lie on either side.

## Exact replay

```js

function exact(D,A,C,T=1n<<24n, budget=2500000){
const counts=Array(D+1).fill(0), min=Array(D+1).fill(null);
const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b), ceil=(a,b)=>-floor(-a,b);
function cut(lo,hi,a,b){
 if(!b)return a>=0n?[lo,hi]:null;
 if(b>0n){const q=ceil(-a,b);if(q>lo)lo=q;}
 else {const q=floor(a,-b);if(hi===null||q<hi)hi=q;}
 return hi!==null&&lo>hi?null:[lo,hi];
}
function go(x,a,m,b,L,U){
 while(true){
   const p=cut(L,U,x-m,a-b);if(!p)return null;[L,U]=p;
   if(a&1n)return [x,a,L,U];
   if(x&1n){
    const h=cut(L,U,A*m-C*x-1n,A*b-C*a);if(!h)return null;[L,U]=h;
    x=(3n*x+1n)/2n;a=3n*a/2n;
   }else{x/=2n;a/=2n;}
 }
}
let work=0,exceed=false,leaves=[];
function rec(d,t,q,m,b,x,a,y,c,L,U){
 if(exceed||++work>budget){exceed=true;return;}
 const f=go(x,a,m,b,L,U);if(!f)return;
 const g=go(y,c,m,b,f[2],f[3]);if(!g)return;
 [L,U]=[g[2],g[3]];counts[d]++;const l=t+q*L;if(min[d]===null||l<min[d])min[d]=l;
 if(d===D){leaves.push([t,q,L,U,m,b].map(x=>x===null?null:String(x)));return;}
 for(let e=0n;e<2n;e++){
  const low=ceil(L-e,2n),high=U===null?null:floor(U-e,2n);if(high!==null&&low>high)continue;
  rec(d+1,t+q*e,2n*q,m+b*e,2n*b,f[0]+e*f[1],2n*f[1],g[0]+e*g[1],2n*g[1],low,high);
 }
}
rec(0,0n,1n,25339n,24576n,25339n,24576n,45217n,49152n,T,null);
return {leaves,counts,min:min.map(x=>x===null?null:String(x)),work,exceed};
}
function calc(K,C=4,Bot=1){
const m0=25339n,m1=24576n, p0=45217n,p1=49152n, cap=BigInt(C),bot=BigInt(Bot);
const fl=(x,y)=>x>=0n?x/y:-((-x+y-1n)/y), cl=(x,y)=>-fl(-x,y);
const mod=(x)=>Number((x%3n+3n)%3n);
function clip(L,U,a,b){ // L<=s<=U and a+b*s>=0
 if(b===0n)return a>=0n?[L,U]:null;
 if(b>0n){const t=cl(-a,b);if(t>L)L=t;}
 else{const t=fl(a,-b);if(U===null||t<U)U=t;}
 return U!==null&&L>U?null:[L,U];
}
let A=[[0n,8n,0n,null,m0,8n*m1,p0,8n*p1]];
const stats=[];
function pass(A,k){
 let B=[];
 for(const [t,D,L,U,y,a,z,b] of A){
  for(let r=0n,delta=(a%3n?3n:1n);r<delta;r++){
   let t1=t+D*r,D1=D*delta, yy=y+a*r,aa=a*delta,zz=z+b*r,bb=b*delta,lo=cl(L-r,delta),hi=U===null?null:fl(U-r,delta);
   if(hi!==null&&lo>hi||mod(yy)===0)continue;
   let M0=m0+m1*t1,M1=m1*D1;
   for(let e=1;e<=4;e++){
    const q=1n<<BigInt(e),u0=q*yy-1n,u1=q*aa;if(u0%3n)continue;
    const x=u0/3n,ax=u1/3n;
    let Q=clip(lo,hi,x-M0,ax-M1);
    if(Q)Q=clip(...Q,cap*M0-1n-bot*x,cap*M1-bot*ax);
    if(Q)B.push([t1,D1,...Q,zz,bb,x,ax]);
   }
  }
 }
 return B;
}
for(let j=1;j<=2*K;j++){
 A=pass(A,j);
 if(j%2===0){
  let den=A.reduce((best,x)=>x[1]>best?x[1]:best,8n);
  let count=A.reduce((s,x)=>s+(x[3]===null?den/x[1]:0n),0n);
  stats.push([j/2,A.length,String(den),String(count),A.filter(x=>x[3]!==null).length]);
 }
 if(A.length>2e5||!A.length)break;
}
return {A,stats};}



const T=((1n<<64n)-25339n+24575n)/24576n;
const F=exact(38,693n,100n,T),G=exact(38,7n,1n,T),R=calc(20,693,100);
const S=new Set(F.leaves.map(a=>a[0])), A=G.leaves.filter(a=>!S.has(a[0]));
const P=3n**19n,mod=(x,m)=>(x%m+m)%m;
function inv(a,b){let c=1n,d=0n,m=b;while(b){const q=a/b;[a,b]=[b,a-q*b];[c,d]=[d,c-q*d];}return mod(c,m);}
const Q=1n<<38n,I=inv(Q/8n,P);
if(R.A.some(u=>u[1]!==8n*P||u[2]!==0n||u[3]!==null))throw Error('back');
const bank=[...new Set(R.A.map(u=>String(mod(u[0]/8n*I,P))))].map(BigInt).sort((x,y)=>x<y?-1:x>y?1:0);
function next(s,w){const b=mod(s+w,P);let a=0,z=bank.length;while(a<z){let h=(a+z)>>1;if(bank[h]<b)a=h+1;else z=h;}return s+(a<bank.length?bank[a]-b:P+bank[0]-b);}
const fl=(a,b)=>b<0n?fl(-a,-b):(a>=0n?a/b:-((-a+b-1n)/b));
let Bst=[7n,1n],info=[],ct=0;
function hit(y,m,r){if(y*Bst[1]<m*Bst[0]){Bst=[y,m];info=r;}}
for(const row of A){
 let [t,q,lo,hi,B,M]=row.map(x=>x===null?null:BigInt(x));if(q!==Q||t%8n)throw Error('front');
 let F=[];for(let [z,d] of [[B,M],[2n*B-5461n,2n*M]])while(!(d&1n)){
  if(z&1n){F.push([z,d]);z=(3n*z+1n)/2n;d=3n*d/2n;}else{z/=2n;d/=2n;}
 }
 const w=mod(t/8n*I,P), ss=new Set([next(lo,w)]);
 function before(s){const b=mod(s+w,P);let a=0,z=bank.length;while(a<z){let h=(a+z)>>1;if(bank[h]<=b)a=h+1;else z=h;}return s-(a>0?b-bank[a-1]:b+P-bank.at(-1));}
 if(hi!==null)ss.add(before(hi));
 for(let i=0;i<F.length;i++)for(let j=0;j<i;j++){
 const [x,a]=F[i],[y,b]=F[j];if(a===b)continue;
 let z=fl(y-x,a-b);if(z<lo-1n||hi!==null&&z>hi)continue;
 ss.add(next(z+1n,w));ss.add(before(z));
 }
 for(const s of ss)if(s>=lo&&(hi===null||s<=hi)){let y=F.reduce((r,[u,a])=>u+a*s>r?u+a*s:r,0n);hit(y,B+M*s,[t,s,t+q*s]);ct++;}
 if(hi===null){let y=F.reduce((r,[u,a])=>a>r?a:r,0n);hit(y,M,[t,'inf']);}
}

const Q7=calc(20,7,1);
const key=x=>x.map(String).join(',');
const R_set=new Set(R.A.map(key));
if(Q7.A.length!==R.A.length||Q7.A.some(u=>!R_set.has(key(u))))throw Error('backward not stable');
const t0=BigInt(info[2]),q0=mod(t0,Q),u0=mod(t0,8n*P);
const matchForward=G.leaves.find(a=>BigInt(a[0])===q0),matchBack=R.A.filter(a=>a[0]===u0);
const strict=exact(38,Bst[0],Bst[1],T);
const tight=exact(38,Bst[0]+1n,Bst[1],T);
const found=(r)=>r.leaves.some(([u,v,L,U])=>BigInt(u)===q0&&(t0-BigInt(u))/BigInt(v)>=BigInt(L)&&(U===null||(t0-BigInt(u))/BigInt(v)<=BigInt(U)));
const mod9=new Set(R.A.map(a=>String(a[0]%9n)));
const m=25339n+24576n*t0;
if(F.exceed||G.exceed||strict.exceed||tight.exceed||F.leaves.length!==1540||A.length!==202||
 F.leaves.some(([u,q,l,h])=>h!==null||BigInt(u)+BigInt(q)*(BigInt(l)-1n)>=T||BigInt(u)+BigInt(q)*BigInt(l)<T)||
 Bst.join()!=="135463382336292039485,19532051660194996987"||t0!==794761216642048n||
 !matchBackward()||found(strict)||!found(tight))throw Error("certificate");
function matchBackward(){return matchBack.length===1&&t0>=T;}
console.log({threshold:Bst.map(String),t:String(t0),residues:[String(t0%144n),String(t0%1440n)]});

```
