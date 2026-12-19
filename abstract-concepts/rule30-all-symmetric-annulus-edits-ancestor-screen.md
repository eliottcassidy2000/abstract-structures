# All reflected annulus edits at the time-64 Rule 30 cut

This extends [the 295-word run-family test](https://github.com/eliottcassidy2000/math/blob/5ae3c8a2639465cc0fd5eb71f0759f8757352bfc/research/rule30-two-genuine-ancestor-rim-reads-exclude-295-run-family.md). Start with the actual single-impulse row at time 64. For each of the 17 positions j=32,…,48, independently toggle both positions ±j or neither. This keeps both genuine 16-site collars, the inner core, and all inherited linear center readings: the symmetric difference has zero center under reflection-symmetric Rule 150. It does not keep nonlinear Rule 30 by symmetry.

Of **131,071** nonzero edits, exactly one survives through 14 compact backward steps and none survives 15. The final edit mask is 108219, with bit 0 corresponding to j=32. This is exhaustive for the reflected annulus, not just the chosen run language.

| Backward depth demanded | Nonzero edits surviving | Minimum earlier left-collar bit reads to reject them all |
| ---: | ---: | ---: |
| 10 | 110 | 4 |
| 11 | 57 | 3 |
| 12 | 29 | 2 |
| 13 | 4 | 1 |
| 14 | 1 | 1 |
| 15 | 0 | 0 |

At depth 12, read the left collar at (5,11) and (12,1), with the first coordinate reverse depth and the second zero-based distance from the corresponding left rim. At depth 13 just (5,11) suffices. At 14, (1,11) suffices for the last survivor. To certify minimum read budgets, encode the alternatives each read excludes as a bitmask and exhaust every smaller subset of reads. Since matching right collars is inherited by compact predecessors, they need not be tested separately.

A reverse step uses p(i−1)=q(i) XOR (p(i) OR p(i+1)) with two right zeros. The two left values outside the shrunk cone must be zero. Check that condition at every depth (the implementation has padding on both sides). There is no inference here about general ambient perturbations, other times, or the stationary center prizes.

```js

const N=64,I=2*N,R=4*N+1;
const move=(x)=>{const y=new Uint8Array(R);for(let i=0;i<R;i++)y[i]=(x[i-1]||0)^(x[i]|(x[i+1]||0));return y};
const w=new Uint8Array(R);w[I]=1;const G=[w];for(let k=1;k<=N;k++)G.push(move(G[k-1]));
const hist=Array(N+1).fill(0), ids=Array.from({length:N+1},()=>[]);
const x=new Uint8Array(R),y=new Uint8Array(R);
for(let mask=1;mask<(1<<17);mask++){
 x.set(G[N]);for(let j=0;j<17;j++)if(mask>>j&1){x[I+32+j]^=1;x[I-32-j]^=1;}
 let r=N;let a=x,b=y;hist[0]++;
 for(let k=1;k<=N;k++,r--){
  b[I+r]=b[I+r+1]=0;
  for(let i=I+r;i>=I-r;i--)b[i-1]=a[i]^(b[i]|b[i+1]);
  if(b[I-r]||b[I-r-1])break;
  hist[k]++; if(k>=6)ids[k].push(mask);
  [a,b]=[b,a];
 }
}
function back(q,r){
 const a=Array(R).fill(0);
 for(let i=I+r;i>=I-r;i--)a[i-1]=q[i]^(a[i]|a[i+1]);
 return a[I-r]||a[I-r-1]?null:a;
}function observations(d, aa){let patterns=Array.from({length:d*16},()=>0n), altMask=[];
for(let m=0;m<aa.length;m++){
 const row=G[N].slice(),mask=aa[m];for(let j=0;j<17;j++)if(mask>>j&1){row[I+32+j]^=1;row[I-32-j]^=1;}
 let q=row;
 for(let k=1;k<=d;k++){q=back(q,N-k+1);if(!q)throw Error("replay");
   for(let j=0;j<16;j++){const p=I-N+k+j;if(q[p]!==G[N-k][p])patterns[(k-1)*16+j]|=1n<<BigInt(m);}
 }
}
const total=(1n<<BigInt(aa.length))-1n;
const pos=i=>[1+(i>>4),i&15];
const O=patterns.map((s,i)=>[i,s]).filter(([i,s])=>s!==0n);
let cover=[];
outer:for(let k=0;k<=4;k++){
 const rec=(i,m,pp)=>{
  if(m===total){cover=pp;return true}
  if(pp.length===k)return false;
  for(let j=i;j<O.length;j++){const [x,s]=O[j];if((m|s)!==m&&rec(j+1,m|s,[...pp,pos(x)]))return true}
  return false;
 };
 if(O.reduce((z,[,s])=>z|s,0n)!==total)return {uncovered:"yes"};
 if(rec(0,0n,[]))break outer;
}
return {d,n:aa.length,cover,allStable:O.reduce((z,[,s])=>z|s,0n)===total};
}

const H=[131071,131071,98303,49151,30207,6655,3871,1535,1231,259,110,57,29,4,1];
if(String(hist.slice(0,15))!==String(H)||hist.slice(15).some(Boolean)||String(ids[14])!=="108219")throw Error("survivors");
const out=[10,11,12,13,14].map(d=>observations(d,ids[d]).cover);
if(String(out.map(t=>t.length))!=="4,3,2,1,1")throw Error("read budgets");

```
