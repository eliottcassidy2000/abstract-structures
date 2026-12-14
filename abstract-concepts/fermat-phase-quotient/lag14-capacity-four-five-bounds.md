# Two more rows of the physical endpoint omission ladder

Retain the same twelve XOR-bank slots. For the large-prime bank alone, the [critical lag-14 theorem](https://github.com/eliottcassidy2000/math/commit/a20788c67636f3376146c93d75baaf48b67005c5) says 64 phase pairs have distance 136722, every other pair has at least 136758, and these critical pairs all cross quotient blocks. Thus near the endpoint, the task of maximizing omissions is named capacity packing, for either quotient or full-phase decoding. If the target distance is 136722−c, each of the 64 critical pairs admits c omitted separations; every nonzero omitted slot costs at least 18 of those incidences. Slot zero is always dispensable.

Two explicit physical packings give the following additional rows:

| target distance | nonzero omissions | further slots beyond the retained twelve |
|---|---:|---:|
| 136718 | 12–14 | 274150–274152 |
| 136717 | 16–17 | 274147–274148 |

At distance 136718 the packing supports 68358 wrong replies and one erasure, or 68357 wrong replies and three erasures. At distance 136717 it supports 68358 wrong replies without erasures. These intervals are not exact minima; the 136717 row is within one slot. Compare the [one-below-endpoint bracket](https://github.com/eliottcassidy2000/math/commit/5c4959de63da2c544e25e5457609c1dd57aca2e8) at capacity three, and [the exact capacity-two result](https://github.com/eliottcassidy2000/math/commit/f57e06d16f25e1a8ff4fe1489a9c1abf592921cf).

The lower bound on retained slots is the elementary aggregate upper bound floor(64c/18) on nonzero omissions. The constructive bounds use the following named omission sets, with zero added to either:
- c=4: 273107, 52275, 107684, 78287, 208385, 257729, 219237, 49262, 247626, 156222, 197643, 186061.
- c=5: 13837, 196295, 17120, 218829, 107315, 239838, 230371, 273149, 226036, 54940, 156559, 221392, 118293, 11009, 37351, 260308.

The following replay checks *all* raw phase pairs, not just the named bottleneck. The witness search is not part of the verification.

```js


function sqpow(a,n,p){let z=1%p;for(;n;n=Math.floor(n/2),a=a*a%p)if(n%2)z=z*a%p;return z;}
function board(p,o,n){
 const a=sqpow(2,sqpow(2,n-1,o),p),C=sqpow(2,2*n+3,p);
 return [a,C];
}
function bits(p,o,n,S){
 const [a,C]=board(p,o,n),F=(a*a+1)%p,r=new Uint32Array(Math.ceil(p/32));
 for(let k=0,x=(a+1)%p;k<p;k++,x=(x+C)%p)if(S[(x*x%p-F+p)%p])r[k>>5]|=1<<(k%32);
 return r;
}
function pop(x){x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24;}


const A=[513,724,2491,2255,1921,736,1336,1242,2493,79,911,453,1906,1517,31,2131,1623,2312,2096,2513,961],B=[230600,211838,113579,173483,50230,213198,267043,42555,155399,94949];

function words(p,o,L,Q){
 const sq=new Uint8Array(p);for(let i=0;i<p;i++)sq[i*i%p]=1;
 return Array.from({length:L},(_,i)=>{const[a,C]=board(p,o,i+8),F=(a*a+1)%p;return Q.reduce((z,k,j)=>{const x=(a+1+C*k)%p;return z|(sq[(x*x%p-F+p)%p]<<j);},0);});
}
const w1=words(2521,1260,1260,A),w2=words(274177,128,64,B),W=[];
for(let i=0;i<w1.length;i++)for(let j=i%4;j<w2.length;j+=4)W.push(w1[i]|w2[j]<<A.length);
if(W.length!==20160||new Set(W).size!==W.length)throw Error("CRT");





const p=274177,sq=new Uint8Array(p),C=[];
for(let x=0;x<p;x++)sq[x*x%p]=1;
for(let j=0,c=2**19%p;j<64;j++,c=4*c%p)C.push(c);
const raw=Uint8Array.from({length:p},(_,x)=>sq[((2+x)**2-2+p)%p]);
const keep=new Set([...B,133547,135026]);
const hist=new Uint32Array(1025),pool=[];let D0=0,minSize=64,zeros=[];
for(let k=0;k<p;k++){
 const V=C.map(c=>raw[c*k%p]);
 let a=0,h=0;
 for(let j=0;j<64;j+=4){
  const b=V[j]+V[j+1]+V[j+2]+V[j+3];a+=b;h+=b*(4-b);
 }
 const cut=a*(64-a)-h;
 if(keep.has(k)){D0+=cut;continue;}
 hist[cut]++;
 let lo=0,hi=0,r=0;
 for(let j=0;j<64;j++)if(V[j]!==V[(j+14)&63]){
  if(j<32)lo|=1<<j;else hi|=1<<(j-32);r++;
 }
 if(!r)zeros.push(k);
 else {
  minSize=Math.min(minSize,r);
  if(r<=28)pool.push([k,lo,hi,r]);
 }
}
if(String(zeros)!=='0'||minSize!==18)throw Error('minimum cut');


const batches=[[4,[273107,52275,107684,78287,208385,257729,219237,49262,247626,156222,197643,186061]],[5,[13837,196295,17120,218829,107315,239838,230371,273149,226036,54940,156559,221392,118293,11009,37351,260308]]];
const tab=[];
for(let h=1,r=4;h<=32;h++,r=4*r%p){let n=0;for(let x=0,y=0;x<p;x++,y=(y+r)%p)n+=raw[x]^raw[y];tab.push(n);}
for(const [k,S] of batches){
 if(S.some(j=>keep.has(j))||S.length!==new Set(S).size)throw Error("omission legality");
 let min=p;
 for(let i=0;i<64;i++)for(let j=i+1;j<64;j++){let a=Math.min(j-i,64-j+i),n=tab[a-1];for(let s of S)n-=raw[C[i]*s%p]^raw[C[j]*s%p];min=Math.min(min,n);}
 if(min!==136722-k)throw Error(JSON.stringify({k,min}));
}

```
