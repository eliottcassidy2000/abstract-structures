# The short lag-14 omission graph is a matching plus one long cycle

At the [physical error ceiling](https://github.com/eliottcassidy2000/math/blob/a20788c67636f3376146c93d75baaf48b67005c5/research/fermat_phase_physical_cut_cap_and_maximal_error_packing_20261214.md), two nonconstant slots can be omitted exactly when their named lag-14 masks are disjoint. The extent to which low weight helps is sharply limited by the following **exact short-mask compatibility graph**.

* The **128 weight-18** slots form two 64-slot orbits under physical multiplication by 4. Within either orbit every pair intersects. Between the orbits the disjointness graph is exactly a matching: a slot has one disjoint partner, obtained by rotating the pair 257 and 219975 together. In the rotation indexing rooted at 257 and 13735, the required lag is 57 mod 64.
* A weight-18 slot is **never** disjoint from a weight-20 slot.
* Among the **512 weight-20** slots the compatibility graph has exactly **128 isolated vertices, 128 isolated edges, and one cycle of length 128**. In particular there are 256 compatible pairs at weight 20, not a forest of interchangeable copies.

The first statement follows by scanning the two representative-versus-orbit rows and then using the rotation action on the 64 named critical comparisons. For the third, create the graph on weight-20 slots and count connected components and edge counts; degree at most two and connectedness make the 128-vertex, 128-edge component a cycle. There are no retained original slots in either of these two weight classes. Results are for the declared short subgraph, not a classification of all optimal omission pairs, which may involve larger cuts.

The distinction matters at the next endpoint: capacity three is not merely a disjoint matching of short masks. A cycle of pairing choices can coexist with zero triples under capacity one, and its edges are not interchangeable under higher-capacity constraints. This is a named cycle on the **omission choices**, separate from the two lag-14 cycles on the phases.

## Replay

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
if(D0!==11572||hist[994]!==96||hist.slice(995).some(Boolean)||
 String(zeros)!=="0"||minSize!==18||pool.length!==63037)throw Error("cut scan");


const want=pool.filter(x=>x[3]===18),by=new Map(want.map(x=>[x[0],x])),o=[];
for(const k0 of [257,13735]){
 let k=k0, which=[];
 do{const a=by.get(k);if(!a)throw Error("orbit");which.push(a);k=4*k%p;}while(k!==k0);
 o.push(which);
}
if(want.length!==128||o.some(t=>t.length!==64)||new Set(o.flatMap(t=>t.map(a=>a[0]))).size!==128)
 throw Error("weight-18 paths");
const disjoint=(a,b)=>!((a[1]&b[1])||(a[2]&b[2]));
for(const O of o)if(O.slice(1).some(k=>disjoint(O[0],k)))throw Error("same-orbit pair");
const cross=o[1].flatMap((k,j)=>disjoint(o[0][0],k)?[j]:[]);
if(String(cross)!=="57")throw Error("different-orbit partners");


const P1=pool.filter(o=>o[3]===18),P2=pool.filter(o=>o[3]===20);
const g=new Map,by20=new Map(P2.map(a=>[a[0],a]));
for(let i=0;i<P2.length;i++)for(let j=i+1;j<P2.length;j++)if(disjoint(P2[i],P2[j])){
 let a=P2[i][0],b=P2[j][0];if(!g.has(a))g.set(a,[]);if(!g.has(b))g.set(b,[]);g.get(a).push(b);g.get(b).push(a);}
let seen=new Set,c={};
for(const k of g.keys())if(!seen.has(k)){let Q=[k];seen.add(k);for(let i of Q)for(let j of g.get(i))if(!seen.has(j)){seen.add(j);Q.push(j);}
 const w=Q.length+":"+Q.reduce((s,k)=>s+g.get(k).length,0)/2;c[w]=(c[w]||0)+1;}
if(JSON.stringify(c)!=='{"2:1":128,"128:128":1}'||P2.length-g.size!==128||[...g.values()].some(a=>a.length>2))throw Error("components");
if(P1.some(a=>P2.some(b=>disjoint(a,b))))throw Error("mixed short pair");

```
