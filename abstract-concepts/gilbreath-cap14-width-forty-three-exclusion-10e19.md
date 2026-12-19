# Width 43 excluded through starting prime 10^19

Under gap cap 14 and with at most two gaps exceeding 8, the maximum is at most **42** for starts through 10^19. This strengthens the [width-44 exclusion through 10^20](https://github.com/eliottcassidy2000/math/blob/9a044e5485f4634751ce79d9a59ae7e876a6b8ba/research/cauchy-gilbreath-cap14-width44-prime-exclusion-through-1e20.md) at the lower height. Up through 10^17 the [exact maximum is 41](https://github.com/eliottcassidy2000/abstract-structures/blob/e62e3ea38dd043b862e63345bfc4c04458fc0182/abstract-concepts/gilbreath-cap14-sharp-forty-one-through-10e17.md); we do not assert 42 occurs above that.

There are 1,658 normalized admissible 43-gap words. CRT through 47 has modulus 614,889,782,588,491,410. Its 439,120,544 word/start candidates above 997 and up to the stated limit all fail a marked-site divisor check, without requiring consecutive marks. The largest first rejecting prime is 271. Exactly two word/start pairs survive through 269: 4646391696384813071 at offset +132, and 2545411160911881461 at offset +176, each rejected by 271. The direct small-start check in the width-42 companion already excludes length 42 for starts at or below 997, so also excludes 43 there.

## Replay (JavaScript)
```js
function run(min=35,B=2){
let P=2,R=[1];for(const p of [3,5,7,11,13,17,19]){const S=[];for(let k=0;k<p;k++)for(const r of R){const v=k*P+r;if(v%p)S.push(v);}P*=p;R=S;}
const D=R.map((q,i)=>(R[i+1]??R[0]+P)-q), n=D.length;
let W=new Set;let r=0,b=0;
for(let l=0;l<n;l++){while(D[r%n]<=14&&b+Number(D[r%n]>8)<=B){b+=Number(D[r%n]>8);r++;}if(r-l>=min){let w="";for(let i=l;i<r;i++)w+=D[i%n]/2;W.add(w);}if(l===r)r++;else b-=Number(D[l%n]>8);}
function report(p){let mx=0;for(const w of W)mx=Math.max(mx,w.length);return [p,W.size,mx,[...W].filter(w=>w.length===mx).slice(0,4)];}
function win(A,V){let i=0,b=0;for(let j=1;j<A.length;j++){const d=A[j]-A[j-1];if(d>14){if(j-i-1>=min)add(A,i,j,V);i=j;b=0;continue;}b+=Number(d>8);if(b>B){if(j-i-1>=min)add(A,i,j,V);while(b>B){b-=Number(A[i+1]-A[i]>8);i++;}}}if(A.length-i-1>=min)add(A,i,A.length,V);}
function add(A,i,j,V){let w="";for(let k=i+1;k<j;k++)w+=(A[k]-A[k-1])/2;V.add(w);}
const reports=[report(19)];
for(const p of [23,29,31,37,41,43,47]){
 const V=new Set;
 for(const w of W){let a=[0],mask=0n;
 for(const x of w)a.push(a.at(-1)+2*+x);
 for(const x of a)mask|=1n<<BigInt(x%p);
 if(mask!==((1n<<BigInt(p))-1n)){V.add(w);continue;}
 for(let k=0;k<p;k++)win(a.filter(x=>x%p!==k),V);
 }
 W=V;reports.push(report(p));
}
return {reports,terminal:[...W]};
}

const W=run().terminal;
function words(n){
 const Z=new Set;
 function go(A,i,left,w,k){
 if(!left){Z.add(w);return;}
 for(let j=i+1;j<A.length&&A[j]-A[i]<=14;j++){
  const d=A[j]-A[i],b=k+Number(d>8);
  if(A.length-j>=left&&b<=2)go(A,j,left-1,w+d/2,b);
 }}
 for(const w of W)if(w.length>=n){const A=[0];for(const c of w)A.push(A.at(-1)+2*Number(c));for(let i=0;i<A.length-n;i++)go(A,i,n,"",0);}
 return [...Z].sort();
}

function screening(W,limit){
 const small=[2,3,5,7,11,13,17,19,23,29,31,37,41,43];
 const primes=Array.from({length:996},(_,i)=>i+2).filter(x=>{for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;});
 const stats=[];
 for(const w of W){
  const A=[0];for(const c of w)A.push(A.at(-1)+2*Number(c));
  let M=1n,R=[0n],lock=[];
  const masks=new Map;
  for(const p of primes){
   const V=new Uint8Array(p);for(const x of A)V[(p-x%p)%p]=1;masks.set(p,V);
   if(p>47)continue;
   const q=BigInt(p),S=[];
   for(const r of R)for(let j=0n;j<q;j++){const t=r+j*M;if(!V[Number(t%q)])S.push(t);}
   M*=q;R=S;if(p===19)lock=R.map(String);
  }
  const filter=primes.filter(p=>p>47).map(p=>[BigInt(p),masks.get(p)]);
  let count=0,pass=[],least=null,last=-1,bs=0;
  for(const r of R)for(let v=r;v<=limit;v+=M){
   if(v<=997n)continue;count++;
   if(least===null||v<least)least=v;
   let j=0;while(j<filter.length&&!filter[j][1][Number(v%filter[j][0])])j++;
   last=Math.max(last,j);
   if(j===filter.length)pass.push(String(v));else bs=Math.max(bs,Number(filter[j][0]));
  }
  stats.push({w,lock,mod:String(M),phases:R.length,count,least:String(least),maxNeededPrime:bs,pass});
 }
 return stats;
}
const t=screening(words(43),10n**19n);
console.log(t.length,t.reduce((a,b)=>a+b.count,0),Math.max(...t.map(x=>x.maxNeededPrime)),t.filter(x=>x.pass.length));
```
