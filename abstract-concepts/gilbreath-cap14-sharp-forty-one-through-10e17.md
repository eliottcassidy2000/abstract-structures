# The sharp cap-14 maximum of 41 extends through 10^17

The [10^16 sharp bound](https://github.com/eliottcassidy2000/abstract-structures/blob/43943c0316ca2ce51dee0b03a23e3cd3bbd681b9/abstract-concepts/gilbreath-cap14-actual-width-forty-one-first-finite-sharp-range.md) extends one decade, to starting prime 10^17. The first 42 primes still witness 41 gaps. All 11,130 admissible 42-gap words were tested using the wheel through 43, then exact divisibility. There were 202,351,664 eligible word/start pairs above 997. All were rejected by primes at most 263. The only pair requiring 263 starts at 56430324699033401 and is rejected at the mark +72. Runs starting at primes at most 997 were checked separately by the same direct-prime method, with a list extended through 1,600 to include every possible 42-gap prefix. This is a finite cap-dependent bound.

## Replay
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

function fast(W,L,B=43,P=997){
 const primes=[];for(let n=2;n<=P;n++)if(primes.every(q=>n%q))primes.push(n);
 const table=[];
 for(const w of W){
  const O=[0];for(const c of w)O.push(O.at(-1)+2*+c);
  let M=1n,R=[0n], filters=[];
  for(const p of primes){
   const Q=BigInt(p),u=new Uint8Array(p);for(const x of O)u[(p-x%p)%p]=1;
   if(p>B){filters.push([Q,u]);continue;}
   const step=Number(M%Q),inv=Array.from({length:p},(_,i)=>i).find(i=>i*step%p===1),delta=Array.from({length:p},(_,i)=>M*BigInt(i)),A=Array.from({length:p},(_,i)=>i).filter(i=>!u[i]);
   const S=[];
   for(const r of R){const rr=Number(r%Q);for(const a of A){const v=r+delta[((a-rr+p)*inv)%p];if(v<=L)S.push(v);}}
   R=S;M*=Q;
  }
  let count=0,peak=0,pass=[];
  for(const r of R)for(let v=r;v<=L;v+=M)if(v>BigInt(P)){
   count++;let j=0;while(j<filters.length&&!filters[j][1][Number(v%filters[j][0])])j++;
   if(j===filters.length)pass.push(String(v));else peak=Math.max(peak,Number(filters[j][0]));
  }
  table.push({w,count,peak,pass});
 }
 return table;
}
const t=fast(words(42),10n**17n,43,997);
console.log(t.length,t.reduce((a,b)=>a+b.count,0),Math.max(...t.map(x=>x.peak)),t.filter(x=>x.pass.length));
const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;};
const small=Array.from({length:1601},(_,i)=>i).filter(prime);
for(let i=0;small[i]<=997;i++){
 let b=0,n=0;
 for(let j=i;j+1<small.length;j++){
  const d=small[j+1]-small[j];
  b+=Number(d>8);if(b>2||d>14)break;n++;
  if(n>=42)throw Error("small survivor "+small[i]);
 }
}
```
