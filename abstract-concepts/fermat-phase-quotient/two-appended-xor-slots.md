# Two appended raw slots unlock exactly one quotient parity

On the [ten selected large-prime slots](https://github.com/eliottcassidy2000/math/blob/23555b04cfb5a74f33efdbf75b0d5f56e80d55b5/research/fermat_phase_quotient_xor_and_fixed_error_threshold_20261214.md), no nonempty XOR (even of all ten) is constant within each block of four phases. Appending at most one raw slot does not allow a **nonconstant** quotient-only XOR: slot 0 gives only the constant-one report. Among **all** two-slot extensions there is exactly one unordered pair that allows one: **133547 and 135026**. The parity uses these two plus original slots **230600, 211838, 113579, and 155399**. Across the 16 quotients, the result, in ascending quotient order, is the bit string of 4561 padded to sixteen bits (most significant first). This is linear parity readout, distinct from arbitrary Boolean decoding, resilience to noisy replies, and primality.

## Reduce signatures modulo the original span

Write the phase j=4b+c, and assign every slot its 48-bit relative signature: the three XORs with c=0 in each of the sixteen blocks. This is the marked four-vertex tournament star read: it forgets the block value but keeps its three discrepancies. A parity is block-constant exactly when these signatures sum to zero. Gaussian elimination gives rank ten on the original ten records. A one-slot extension could yield a quotient-only parity only if its raw signature lies in their span. Two can do it only if their signatures agree in the quotient by that span. Alongside every reduced signature keep the ten-bit coefficient word used to reduce it; XOR the two coefficient words to recover the unique old-slot correction.

The following exact scan checks that the only new slot reducing to zero is the constant-one slot 0, and that over 274,167 new slots there is only one collision. The two good slots have coefficient mask 263=1+2+4+256, of weight four. Computing the retained block values proves this parity is nonconstant. Search is linear in the number of physical slots after the signature computation, not quadratic in the candidate pair count.

## Replay (JavaScript)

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



const sig=w=>{let q=0n;for(let j=0;j<64;j+=4)for(let i=1;i<4;i++)q=(q<<1n)|BigInt((w[j]^w[j+i])&1);return q;};
const v=B.map((_,i)=>sig(w2.map(w=>w>>>i)));
let target=new Map;
for(let z=0;z<1024;z++){let a=0n;for(let i=0;i<10;i++)if(z>>i&1)a^=v[i];target.set(a,z);}
const p=274177,Q=Array.from({length:64},(_,j)=>board(p,128,j+8)[1]),S=new Uint8Array(p);for(let i=0;i<p;i++)S[i*i%p]=1;

const tab=new Map, SG=[],canonical=[],qMask=(1n<<48n)-1n;
const top=Array.from({length:48},(_,j)=>1n<<BigInt(47-j));
const piv=Array(48).fill(null);for(let i=0;i<10;i++){
 let x=v[i],m=1<<i;
 for(let j=0;j<48;j++)if(x&top[j]){if(piv[j]){x^=piv[j][0];m^=piv[j][1];}else {piv[j]=[x,m];break;}}
}
const red=x=>{let m=0;for(let j=0;j<48;j++)if(piv[j]&&(x&top[j])){x^=piv[j][0];m^=piv[j][1];}return [x,m];};
let hits=0,nonconst=0,minimum=Infinity,best,zeros=0;
for(let k=0;k<p;k++){
 if(B.includes(k))continue;
 const w=Q.map(c=>{let x=(2+c*k)%p;return S[(x*x-2+p)%p];});let q=0;
 for(let j=0;j<64;j+=4)q=2*q+w[j];
 const [z,m]=red(sig(w)); if(z===0n){zeros++;if(k!==0||m!==0||q!==65535)throw Error('unexpected zero coset');} const prev=tab.get(z);
 if(prev){
  for(let [j,r,f] of prev){hits++;let z=m^r,o=q^f;
   for(let k=0;k<16;k++)o^=(pop(w2[4*k]&z)&1)<<(15-k);
   if(o!==0&&o!==65535){nonconst++;let wt=2+pop(z);
    if(wt<minimum){minimum=wt;best=[j,k,z,o];}
   }
  }prev.push([k,m,q]);
 }else tab.set(z,[[k,m,q]]);
}
if(zeros!==1||hits!==1||nonconst!==1||minimum!==6||String(best)!=="133547,135026,263,4561"||piv.filter(Boolean).length!==10)throw Error("quotient coset census");

```
