# A fixed 41-read single-pivot Rule 30 decoder for one wrong bit

The [42-read bank](https://github.com/eliottcassidy2000/math/blob/f200aac7cc638e0a66000f0650b37efe324815b4/research/heraclitus-rule30-42-sparse-one-lie-and-adaptive-erasure.md) can be reduced to **41** fixed offsets for the single pivot −41, with 131,072 phases. They are distinct modulo the half-period as well. The Hamming lower bound is still 22. This is not an optimality claim and does not concern the moving center.

Starting from the clean 29-probe bank, the short list of phase pairs at distance below three can be divided by two using simultaneous complementation of both signatures. The antipodal pairs themselves cannot be on that list. Greedy choices keep both kinds of unfinished pairs: those needing one further distinction and those needing two. Give the latter a higher search priority near the end to avoid leaving a pair that one offset cannot fix. In the final step scan every offset, not just a random menu. The successive unresolved pair-orbit counts are 4398, 2470, 1412, 821, 493, 299, 188, 117, 67, 37, 21, 8, then zero. Exactly five unused offsets repair the last eight orbits for that 40-offset prefix. In the final bank there are 380 labeled unordered phase pairs at distance exactly three. Every coordinate appears in at least 16 of their distinguishing sets, so no coordinate can be removed from *this* bank alone.

The following certificate checks all pairs via disjoint coordinate buckets: if a pair is closer than d it must agree on at least one of d disjoint blocks, and it is then inspected in that bucket. Distinct modulo the half-period means no need to query physically duplicated phase classes. Verification does not rely on the search.
```js

const N=131072,L=N/2,mask=N-1,w=new Uint8Array(N);let x=1n;for(let i=0;i<N;i++){w[i]=Number((x>>41n)&1n);x=(x^((x<<1n)|(x<<2n)))&((1n<<43n)-1n);}
const pc=(x)=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;};
function bad(S,d,lim=1e8){
 const lo=new Int32Array(N),hi=new Int32Array(N),code=new Float64Array(N);
 for(let i=0;i<N;i++){let a=0,b=0;for(let j=0;j<S.length;j++){if(j<23)a|=w[(i+S[j])&mask]<<j;else b|=w[(i+S[j])&mask]<<(j-23);}lo[i]=a;hi[i]=b;code[i]=a+2**23*b;}
 const seen=new Set(), out=[];
 for(let k=0;k<d;k++){let l=Math.floor(k*S.length/d),r=Math.floor((k+1)*S.length/d),mod=2**(r-l),shift=2**l;const head=new Int32Array(mod).fill(-1),next=new Int32Array(N);
 for(let i=0;i<N;i++){const c=Math.floor(code[i]/shift)%mod;
  for(let j=head[c];j>=0;j=next[j]){const ds=pc(lo[i]^lo[j])+pc(hi[i]^hi[j]);if(ds<d){const ky=i*N+j;if(!seen.has(ky)){seen.add(ky);out.push([i,j,ds]);if(out.length>=lim)return out;}}}
  next[i]=head[c];head[c]=i;
 }}
 return out;
}



const S=[0,41494,47275,31479,29144,65466,3401,51975,52754,6586,62016,48389,50613,47684,5394,35926,44871,15368,18078,62816,23773,23478,65473,29882,36978,41288,42519,13730,241,64574,9911,19105,6743,58795,64577,62078,51185,18871,51876,9630,24950];
if (S.length!==41 || new Set(S).size!==41 || S.some(s=>s<0||s>=L)) throw Error("offsets");
for(let t=0;t<L;t++) if(w[t]===w[t+L]) throw Error("antiperiod");
const a=bad(S,4), hits=Array(41).fill(0);
if(a.length!==380) throw Error("distance-three census");
for(const [i,j,d] of a) {
  if(d!==3) throw Error("distance below three");
  for(let k=0;k<41;k++) if(w[(i+S[k])&mask]!==w[(j+S[k])&mask]) hits[k]++;
}
if(Math.min(...hits)!==16) throw Error("puncture test");
```

Contrast the [Rule 90 exact fixed lower bound](rule30-fixed-sparse-fault-tolerant-pivot-decoders.md): neighboring phases in its square wave have only two transition classes over a full period. The Rule 30 sparse decoder uses the actual named phase-pair comparisons; it is not a consequence of the repeatable singleton-cover semigroup laws.
