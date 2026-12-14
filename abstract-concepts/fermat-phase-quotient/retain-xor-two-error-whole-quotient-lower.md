# A pairwise obstruction when retaining the XOR circuit for whole-quotient recovery

Keep the ten original large-prime slots and the unique [quotient XOR pair](https://github.com/eliottcassidy2000/abstract-structures/blob/3ad247e201d3fb95b5e9ccfb8a68be5e6c08d65a/abstract-concepts/fermat-phase-quotient/two-appended-xor-slots.md) 133547, 135026. With distinct appended raw slots read once, recovering the **whole 16-valued quotient** despite two wrong replies requires **at least five further slots**, for at least seventeen reads. The two XOR slots already in place make this at least seven additions to the original ten-slot bank within this restricted class. Compare the [general five-addition lower bound](https://github.com/eliottcassidy2000/math/commit/3eb82434bab859434a69207e52a56fd1bc1d8f7e) for unconstrained extensions. It does not contradict the four further slots that suffice to protect the single parity bit.

## Two distance-one obligations must share three slots

With the forced pair in place, the opposite-quotient distance-one pairs are (16,34) and (29,34); there are 25 additional opposite-quotient pairs at distance two. Suppose five more slots attained cross-quotient distance at least five. At least four of the five slots must separate each distance-one pair. Irrespective of whether the missed slot is the same, **at least three slots separate both pairs**.

For each raw slot separating both, mark its failures (no separation) on the 25 distance-two pairs. There are 68,480 eligible slots outside the 12 already kept. If the final distance is five, each distance-two pair can be missed at most twice among the five new slots. Therefore the three jointly eligible slots must have **empty triple intersection of their failure masks**. Pairwise disjointness is not necessary at five additions; a pairwise-only replay cannot establish the six-slot lower bound. The verified unconditional conclusion of the scan below is instead a structural one: **every two jointly eligible slots share a failed distance-two pair**. In particular four additions are impossible, because then all four slots must separate both distance-one pairs and any two must have disjoint failure masks. This establishes **five**, not six, as the guaranteed number of *further* additions beyond the retained pair. For five, every pair among three jointly eligible slots must pay for a different exhausted witness.

## Replay

For each occurrence count on the 25-bit masks, subset-zeta sums count all partners inside its bitwise complement. They are all zero for nonself partners. The zero-mask bucket is empty anyway. This uses the full named failure ledger, not a comparison of total Hamming weights.

**Constructive upper bounds.** Appending the six slots 3284, 258656, 175669, 100487, 78979, 151153 gives cross-quotient distance at least five. Appending the seven slots 81102, 123418, 33985, 168459, 101147, 248921, 33267 instead gives distance at least five for every pair of the 64 phases. Thus the retained-pair brackets are **five to six** further slots for the quotient and **five to seven** for the full phase.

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



const A2=words(274177,128,64,[133547,135026]),E=[];for(let i=0;i<64;i++)for(let j=i+1;j<64;j++)if((i>>2)!==(j>>2)){let d=pop(w2[i]^w2[j])+pop(A2[i]^A2[j]);if(d<=2)E.push([i,j,d]);}
const L=E.filter(x=>x[2]===1),M=E.filter(x=>x[2]===2);
const p=274177,Q=Array.from({length:64},(_,i)=>board(p,128,i+8)[1]),S=new Uint8Array(p),F=(1<<25)-1;
for(let i=0;i<p;i++)S[i*i%p]=1;
const b=(k,i)=>{let x=(2+Q[i]*k)%p;return S[(x*x-2+p)%p];};
let a=[];
for(let k=0;k<p;k++)if(!B.includes(k)&&k!==133547&&k!==135026&&L.every(([i,j])=>b(k,i)!==b(k,j))){
 let m=0;for(let j=0;j<M.length;j++)if(b(k,M[j][0])===b(k,M[j][1]))m|=1<<j;a.push([k,m]);
}
const table=new Uint32Array(1<<25);for(const [k,m] of a)table[m]++;
const zero=table[0];for(let q=1;q<table.length;q*=2)for(let i=0;i<table.length;i+=2*q)for(let j=i;j<i+q;j++)table[j+q]+=table[j];
if(a.length!==68480||L.length!==2||M.length!==25||zero||a.some(([k,m])=>table[F^m]))throw Error("disjoint pair");
for(const [whole,Q0] of [
 [false,[3284,258656,175669,100487,78979,151153]],
 [true,[81102,123418,33985,168459,101147,248921,33267]]
]){
 const slots=[...B,133547,135026,...Q0];
 if(new Set(slots).size!==slots.length)throw Error("duplicate");
 const V=words(p,128,64,slots);
 for(let i=0;i<64;i++)for(let j=i+1;j<64;j++)
  if((whole||(i>>2)!==(j>>2))&&pop(V[i]^V[j])<5)throw Error("upper witness");
}
```

## Sharp update

[The three-phase cut proof](https://github.com/eliottcassidy2000/math/blob/e83cf6ae110b1c88bc7d859f6dc14e7fdf85a30e/research/fermat_phase_retained_xor_triangle_exact_six_20261214.md) closes both brackets at six. The two distance-one pairs share a vertex and their third side is itself a distance-two witness, so every jointly eligible slot misses the same named discrepancy. More strongly, each binary column adds at most two to this triangle's total Hamming distance. The note verifies a six-slot repair for all 64 local phases and gives the general lower bound of 3s further slots for s wrong replies.
