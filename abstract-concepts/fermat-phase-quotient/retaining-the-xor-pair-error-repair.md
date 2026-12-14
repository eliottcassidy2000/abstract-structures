# Keeping the quotient XOR pair costs two more slots for one-error recovery

On the original ten large-prime Fermat slots, append the [unique quotient-XOR pair 133547, 135026](https://github.com/eliottcassidy2000/abstract-structures/blob/3ad247e201d3fb95b5e9ccfb8a68be5e6c08d65a/abstract-concepts/fermat-phase-quotient/two-appended-xor-slots.md). Keep those slots fixed. The particular nonconstant quotient bit picked out by that XOR can be recovered with one possibly wrong reply using **exactly two additional distinct slots**. One choice is **21 and 26**. Total: fourteen raw slots, all read once. This retains the original noiseless parity circuit while adding a separate nonlinear error decoder.

For the bit in question, quotient b is read from the length-16 binary word for 4561, most significant bit first. Two phases of different bit values survive the same one-error transcript iff their codewords have distance at most two. Once the forced pair is added there are exactly nineteen cross-bit conflicts: eighteen at distance two and the lone pair (16,34) at distance one. A single new bit cannot raise a distance-one pair to distance three, regardless of the physical slot. The displayed two extra slots separate the lone pair twice, and each other conflict at least once. This is optimal **conditional on retaining the two parity slots**, not optimal for an arbitrary choice of appended slots or for the entire quotient. In particular it is compatible with [the one-slot nonlinear report](https://github.com/eliottcassidy2000/math/commit/3eb82434bab859434a69207e52a56fd1bc1d8f7e), which recovers a different function.

The two guarantees compose but should not be identified: answer by the six-slot XOR when there are no errors, or by the common bit of all phases at distance at most one from the fourteen-slot readout when an error is allowed. The latter set is nonempty on a promised transcript and all its members have the same bit by the distance test.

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



const p=274177;

function conflicts(A){
 const V=words(p,128,64,A),out=[];
 for(let i=0;i<64;i++)for(let j=i+1;j<64;j++){
  if(((4561>>>(15-(i>>2)))^(4561>>>(15-(j>>2))))&1){
   const d=pop(w2[i]^w2[j])+pop(V[i]^V[j]);if(d<=2)out.push([i,j,d]);
  }
 }return out;
}
const forced=[133547,135026],rows=conflicts(forced);
if(rows.length!==19||JSON.stringify(rows.filter(x=>x[2]===1))!=="[[16,34,1]]")
 throw Error("residual conflict list");
if(conflicts([...forced,21,26]).length)throw Error("two-read witness");

```

## Exact census and two errors

[New proof and witnesses](https://github.com/eliottcassidy2000/math/blob/975f88a3c829523a290fe33ead718c194507b76b/research/fermat_phase_preserve_xor_exact_two_error_and_census_20261214.md): 53,546,862 minimum one-error pairs, with 1 and 1611 lexicographically first. Exactly four extra slots suffice for two errors with this same bit. Every minimum one-error addition leaves the same one-dimensional quotient parity space; an error-correcting report need not produce a second XOR circuit.
