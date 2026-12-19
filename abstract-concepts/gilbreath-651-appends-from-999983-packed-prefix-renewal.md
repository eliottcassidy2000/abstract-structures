# The 999,983 checkpoint certifies 651 capped Gilbreath appends

At the actual consecutive-prime prefix ending at 999,983, **all 651 ordered future apices are binary** for every choice of appended half-gaps in [0,64]. This is a new checkpoint, not an improvement to the 299,903 certificate at the same location. It uses the uniform pulse threshold, so it is compatible with and does not rely on the newer ordered hot-path price.

The old half-gap edge has length 78,496, old maximum input 57, and its whole suffix from depth 19 onward is binary. We used [Hardy's packed genuine-edge replay](https://github.com/eliottcassidy2000/math/blob/61de2b6fff7dd5b64eeb3865ae8df40786c06e96/research/hardy-gilbreath-anchored-fold-budget-and-packed-census.md) and the [all-width prefix renewal](https://github.com/eliottcassidy2000/abstract-structures/blob/bc881e63a23f558e080f23a2cbfd6b0c77681031/abstract-concepts/gilbreath-all-width-prefix-syndrome-guard-248.md). The packed replay also checks that each earlier half-gap apex is binary; the prime-2 first column therefore stays 1.

## Faster search and independent receipt

A search-stage particular solution of Δ^k y=B has k leading zero bits. In formal binary power series, its generating function is z^k B(z)/(1+z)^k, with B now starting at the selected cold depth. For each set bit b of k, invert the factor 1+z^(2^b) by a forward prefix-XOR in stride 2^b. This computes the solution in O(n popcount(k)), rather than running through all nonzero binomial terms at all positions. We independently replay the winning route below using the direct binomial recurrence instead. The folded minimum retains the possible boundary phases exactly, not their average.

At cumulative 620 the common binary cutoff is 74,604. The remaining guaranteed reserve through that edge's endpoint is 1,498 ones, exceeding the width-31 price of 1,487. The triangular closure proves all the intervening apices in order. By the same search at 499,979 the cap-64 guarantee is at least 374. The older 299,903 comparison and these larger anchors are finite checkpoints; none proves replenishment, bounded prime gaps, or a failure at the next append.

Separate concept lenses: [marked pair roles instead of plain counts](https://github.com/eliottcassidy2000/math/commit/765f3eb596da2284bf1f2201e2b37fdc35ee6d71), [anchoring a tournament quotient read](https://github.com/eliottcassidy2000/math/commit/ea2c5b4f07832fb9406cb6b3dd84b963f915119c), and the [full Gram certificate versus low-order positives](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ramanujan-local-gram.md). These suggest, respectively, retaining arrival depth, preserving the same original edge through all batches, and checking an actual minimum instead of an aggregate diagnostic.

## Exact standalone certificate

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
 if(t[0]!==D)throw Error('first cut');let rs=[];
 for(let a=0;a<k.length;a++){const last=a===k.length-1,r=last?31:k[a+1]-k[a],w=oracle(k[a],t[a])(last?n+k[a]:t[a+1]); if(w<=price(r))throw Error([a,w,r]);rs.push(w);}
 return [n,D,rs];
}
const {cap,B}=run(1000000);const k=[0,7,14,21,28,43,58,73,88,103,118,133,148,163,178,193,208,223,238,253,268,283,314,345,360,375,406,421,436,451,482,513,544,575,590,620],t=[19,595,1198,1803,2439,3850,5269,6705,8205,9765,11311,12872,14516,16188,17888,19604,21346,23055,24806,26550,28356,30173,34059,37992,39925,41861,45864,47807,49745,51716,55810,59890,63987,68205,70335,74604]; const q=verify(B,k,t);if(cap>64||q[0]!==78496||q[2].at(-1)!==1498)throw Error(q);console.log(q);
```
