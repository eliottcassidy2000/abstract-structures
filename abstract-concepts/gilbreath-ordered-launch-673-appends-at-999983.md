# Ordered launch at 999,983 raises the capped guard to 673

Let the genuine prime prefix end at 999,983. Every sequence of **673** arbitrary ordered future half-gaps in [0,64] preserves a binary half-gap apex at each append. This improves [651 at the same checkpoint](https://github.com/eliottcassidy2000/abstract-structures/blob/1acac74b29f0b92824c5e57d4fe8e4663be10563/abstract-concepts/gilbreath-651-appends-from-999983-packed-prefix-renewal.md), using the [ordered hot-path launch](https://github.com/eliottcassidy2000/abstract-structures/blob/385b1c554f42cd5504c5514b39f9b12764785b95/abstract-concepts/gilbreath-ordered-hot-path-cooling-265-appends.md) that raised the 299,903 checkpoint to 265. It is still conditional on the stated cap and finite.

## Two types of renewal

At the old binary start (absolute depth 19), trace any hot cell backward along its larger parent. Its sibling toll is at most 62 in total. Each vertical segment must pay at least the exact parity-window minimum on its feeding column, whose bits are a repeated binary integration of the original edge. Allow each segment to choose its own phase and charge nothing for diagonal transitions. This can only extend a possible hot path, so an upper bound on the relaxed path's death time suffices. For each column and spent budget retain only the latest reachable depth, since cutting the start forward cannot increase that vertical segment's parity toll. The first 63 columns are all binary by depth 2,449. For comparison, the analogous 32-column cutoff is 867.

After this launch all remaining cohorts use the [uniform pulse price and exact ordered-prefix renewal](https://github.com/eliottcassidy2000/abstract-structures/blob/bc881e63a23f558e080f23a2cbfd6b0c77681031/abstract-concepts/gilbreath-all-width-prefix-syndrome-guard-248.md). At cumulative 642, depth 74,247, the right edge has a guaranteed 1,648 residual pulses; the final 31 cost fewer than that. The final triangular continuation verifies successive apices rather than just the last one. No upper bound at append 674 or indefinite renewal is asserted.

Three sampled archive lenses: the [Paley projective collar](https://github.com/eliottcassidy2000/math/commit/fcb2395559fbe694e7295a2700a6a76f188f401f) warns that a phase anchored in one chart cannot be freely transported; the [fixed-moment Catalan control](https://github.com/eliottcassidy2000/math/commit/60ff89e4b6d229a8abefbcb7fe120da061275f64) distinguishes exact low-order constraints from the residual nonlinear behavior; the [Pythagorean three-branch comparison](https://github.com/eliottcassidy2000/math/commit/a64a29a233980143ca5df41acf65363abf03d3f0) distinguishes the branching record from its lattice endpoint. The hot path argument uses the analogous distinctions explicitly, with independently favorable phases only as a safe relaxation.

## Full certificate

The search uses the fast binary factorization for both types of read. This fixed-path replay instead uses the direct binomial recurrence for the renewal phase.

```js
const run=(X)=>{
 const primes=new Uint8Array(X+1).fill(1);primes[0]=primes[1]=0;
 for(let p=2;p*p<=X;p++)if(primes[p])for(let j=p*p;j<=X;j+=p)primes[j]=0;
 const ps=[];for(let p=3;p<=X;p+=2)if(primes[p])ps.push(p);
 const bits=new Uint32Array(Math.ceil(ps.length/32)),raw=new Uint16Array(ps.length);
 const put=(i,c)=>{const j=i>>>5,m=1<<(i&31);bits[j]=(bits[j]&~m)|((c&1)<<(i&31));raw[i]=c;};
 function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
 let cap=0,cut=-1,S=0,max=0,checksum=0,total=0,non=[],records=[],minima=[Infinity,Infinity,Infinity,Infinity],bands=[10000,100000,300000,750000];
 for(let k=1;k<ps.length;k++){
  let m=k-1,h=(ps[k]-ps[k-1])/2,c=h,next=0,newCut=-1,F=0,R=0,i=0;
  cap=Math.max(cap,h);
  if(h>65535)throw Error('edge storage cap');
  for(;i<m&&(i<=cut||c>1);i++){
   const b=i<=cut?raw[i]:(bits[i>>>5]>>>(i&31))&1;
   if(c>1)newCut=i;
   put(i,c);next+=c;let z=b-c;if(z>0){R+=z;F++;}c=Math.abs(z);
  }
  while(i<m){
   const j=i>>>5,off=i&31,len=Math.min(32-off,m-i),mask=len===32?0xffffffff:(1<<len)-1;
   let q=(bits[j]>>>off)&mask,w=pop(q),f=(w+1-c)>>1;
   F+=f;R+=f;
   q^=q<<1;q^=q<<2;q^=q<<4;q^=q<<8;q^=q<<16;
   const out=((q<<1)^(-c))&mask;
   c^=w&1;next+=pop(out);
   bits[j]=(bits[j]&~(mask<<off))|(out<<off);i+=len;
  }
  put(m,c);next+=c;if(c>1)newCut=m;
  if(c>1||c!==h-S+2*R)throw Error("wall/ledger "+[ps[k],c,h,S,R]);
  if(!F)non.push([ps[k-1],ps[k],h,S,c]);
  for(let j=0;j<bands.length;j++)if(ps[k]>=bands[j]&&F<minima[j]){
   minima[j]=F;records[j]=[ps[k],h,S,F,R,newCut];
  }
  max=Math.max(max,F);checksum=(checksum+R)%1000000007;total+=F;
  if(k===ps.length-1)records.push([ps[k],h,S,F,R,newCut]);
  S=next;cut=newCut;
 }
 return {cap,B:Array.from({length:ps.length-1},(_,i)=>i<=cut?raw[i]:(bits[i>>>5]>>>(i&31))&1)};};


function verify(B,k,t,H=64){
 const n=B.length;
 let D=0;for(let i=0;i<n;i++)if(B[i]>1)D=i+1;
 const price=k=>2**Math.floor(Math.log2(k))*(H-2)+(k-1)*(k+2)/2;
 function oracle(k,t){
  const m=k?2**Math.ceil(Math.log2(k)):1,s=m-k;
  const off=[];for(let j=0;j<k;j++)if((j&k)===j)off.push(j);
  const y=new Uint8Array(n-t+k),lane=new Uint32Array(y.length);
  for(let i=0;i<n-t;i++){let z=B[t+i];for(const j of off)z^=y[i+j];y[i+k]=z;}
  for(let i=0;i<y.length;i++)lane[i]=(i>=m?lane[i-m]:0)+y[i];
  function fold(A,C,k){
   if(!k)return A.reduce((r,v)=>r+v,0);
   if(k===A.length)return A.reduce((r,v,i)=>r+Math.min(v,C[i]),0);
   const h=A.length/2,a=new Int32Array(h),c=a.slice();
   for(let i=0;i<h;i++){
    const x=A[i]+A[i+h],y=C[i]+C[i+h];
    if(k<=h){a[i]=x;c[i]=y;}
    else {a[i]=Math.min(x,y);c[i]=Math.min(A[i]+C[i+h],C[i]+A[i+h]);}
   }
   return fold(a,c,k<=h?k:k-h);
  }
  const ans=new Map();
  return x=>{
   if(ans.has(x))return ans.get(x);
   const a=new Int32Array(m),c=new Int32Array(m);
   for(let j=0;j<m;j++){
    const l=Math.max(0,Math.floor((x-t-1-j)/m)+1),p=l?lane[j+(l-1)*m]:0;a[j]=p;c[j]=l-p;
   }
   const r=fold(a,c,k);ans.set(x,r);return r;
  };
 }
 let rs=[];
 for(let a=1;a<k.length;a++){const last=a===k.length-1,r=last?31:k[a+1]-k[a],w=oracle(k[a],t[a])(last?n+k[a]:t[a+1]); if(w<=price(r))throw Error([a,w,r]);rs.push(w);}
 return [n,D,rs];
}

function order(B,H=64,J=64){
 const n=B.length;
 let D=0;for(let i=0;i<n;i++)if(B[i]>1)D=i+1;
 const price=k=>2**Math.floor(Math.log2(k))*(H-2)+(k-1)*(k+2)/2;
 function guar(w){let k=1;while(w>price(k))k++;return k-1;}
 function oracle(k,t){
  const m=k?2**Math.ceil(Math.log2(k)):1,s=m-k;
  const y=new Uint8Array(n-t+k),lane=new Uint32Array(y.length);
  for(let i=t;i<n;i++) y[i-t+k]=B[i];
  for(let b=1;b<=k;b*=2)if(k&b)for(let i=k+b;i<y.length;i++)y[i]^=y[i-b];
  for(let i=0;i<y.length;i++)lane[i]=(i>=m?lane[i-m]:0)+y[i];
  function fold(A,C,k){
   if(!k)return A.reduce((r,v)=>r+v,0);
   if(k===A.length)return A.reduce((r,v,i)=>r+Math.min(v,C[i]),0);
   const h=A.length/2,a=new Int32Array(h),c=a.slice();
   for(let i=0;i<h;i++){
    const x=A[i]+A[i+h],y=C[i]+C[i+h];
    if(k<=h){a[i]=x;c[i]=y;}
    else {a[i]=Math.min(x,y);c[i]=Math.min(A[i]+C[i+h],C[i]+A[i+h]);}
   }
   return fold(a,c,k<=h?k:k-h);
  }
  const ans=new Map();
  return (a0,x)=>{

   const a=new Int32Array(m),c=new Int32Array(m);
   for(let j=0;j<m;j++){
    const q=Math.max(0,Math.floor((a0-t-1-j)/m)+1),l=Math.max(0,Math.floor((x-t-1-j)/m)+1),p=(l?lane[j+(l-1)*m]:0)-(q?lane[j+(q-1)*m]:0);a[j]=p;c[j]=l-q-p;
   }
   return fold(a,c,k);
  };
 }

 let F=new Int32Array(H-1).fill(D-1),late=D-1,seed=[];
 for(let j=1;j<=J;j++){
   const wt=oracle(j-1,D),G=new Int32Array(H-1),cache=new Map();
   for(let m=0;m<=H-2;m++)for(let u=0;u<=m;u++){
      const a=Math.min(n,F[u]+1),c=m-u,key=a*H+c;
      if(!cache.has(key)){
        let l=a,h=Math.min(n+1,a+2*m+2*j+32);
        while(h<=n&&wt(a,h)<=c){l=h;h=Math.min(n+1,a+2*(h-a));}
        while(h-l>1){let b=(h+l)>>1;if(wt(a,b)<=c)l=b;else h=b;}
        cache.set(key,l);
      }
      G[m]=Math.max(G[m],cache.get(key));
   }
   F=G;late=Math.max(late,F[H-2]); if(late+1<=n)seed.push([j,late+1]);
 }
 return seed;
}
const {cap,B}=run(1000000), reads=order(B,64,63), k=[0,63,78,93,108,123,138,153,167,182,197,212,227,242,257,288,303,318,333,348,379,410,441,472,487,518,549,580,611,642],t=[19,2449,3908,5443,6983,8570,10124,11765,13395,15090,16785,18518,20266,21989,23774,27514,29372,31264,33161,35077,39079,43071,47119,51216,53169,57207,61280,65565,69896,74247];
if(cap!==57||reads.at(-1)[1]!==2449||reads.at(-1)[0]!==63)throw Error('start');
const out=verify(B,k,t);if(out[0]!==78496||out[1]!==19||out[2].at(-1)!==1648)throw Error(JSON.stringify(out));
console.log(out);
```
