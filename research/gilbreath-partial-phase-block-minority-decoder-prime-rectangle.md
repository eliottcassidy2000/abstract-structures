# Partially aligned phase blocks: a fast exact minority decoder

At anchor 299,993, this certificate protects **4,262 actual appends** through 353,621 against 21 changed prime-phase bits, **4,236** through 353,237 against 31, and **4,033** through 350,741 against 95. At budget 95 the four-fold aligned result certified 3,969. These are improved receipts for those budgets, not a claim about the optimum over every parity window or joint attack. At budgets 1 and 2 this restricted scan matches [Ramanujan’s fully unaligned optimum](https://github.com/eliottcassidy2000/abstract-structures/blob/bd89f9f9af845879e1ecf28a3d7f3fac3331a054/research/gilbreath-unaligned-rule90-prime-rectangle-replay.md); at several other budgets it gives fewer appends than a less restricted search. The [height-7 integer receipts](https://github.com/eliottcassidy2000/math/blob/73e333dfe59b7d69af69f7e95e91a308bcc6aaed/research/fermat-gilbreath-whole-rectangle-height-cooling-opposite-boundary.md) are trusted throughout.

## Shift the alignment by one order

Let z_j be the reversed modulo-4 prime phase, with half-gap parity z_j+z_(j+1) over F₂. The parity at difference order t is the evaluation of (1+X)^t on these half-gap bits, hence of (1+X)^(t+1) on the **prime phases**. Align the block in phase orders t+1, rather than in difference orders t.

For B a power of two and phase orders aB+j with 0≤j<B, disjoint low-bit groups have folded values W_i=⊕_(b⊆a) z_(bB+i), where b ranges over binary submasks. Each folded bit can be flipped for cost one, independently of the other low-bit groups. The output on phase order aB+j is the Pascal transform of W at row j. For a retained row interval ℓ,…,r within this block, the edited vector W'_0,…,W'_r kills the whole interval iff its Pascal transform is supported among rows 0,…,ℓ−1. Since the binary Pascal transform is its own inverse, this is precisely the span of its first ℓ columns. The minimum number of phase errors is exactly the Hamming distance of the observed folded vector to that span. Any proposed alteration of a folded bit is realized by changing one of its actual distinct phase coordinates.

Four easy cases give a fast scan over many boundaries:

* ℓ=0: distance is the number of ones in W_0,…,W_r.
* ℓ=P a power of two: the first P columns are precisely all P-periodic words, because their entries depend only on the low bits mod P and restrict to an invertible P×P Pascal matrix. Take the sum of minority counts over the P residue classes.
* ℓ=P−1: the allowed P-periodic profiles have even XOR across the P classes, since the last row of the P×P Pascal matrix is all ones. Take the same sum of minorities, and if the chosen majority signs have odd XOR, add the minimum absolute majority imbalance of any class. A tied or not-yet-hit class has imbalance zero.
* ℓ=P+1: in addition to the P-periodic profiles, the extra column is the bit indicating odd blocks of length P. Take the lesser minority total before or after toggling those blocks.

This differs from pooling attacks on multiple blocks: each check is individually robust to the *whole* allowed phase-edit budget. It is equivalent to the appropriate exact attack distance, not to simply counting the number of odd Rule 90 cells.

## Scan and genuine-prime check

Construct the folded arrays for successively halved B with a single in-place descending butterfly: the two new halves are W_j and W_j⊕W_(j+B/2). For each block and starting offset above, update counts while extending its last row. Majority imbalance changes by one per extension; the minimum absolute imbalance, when needed, updates by a histogram. This costs O(L log² L + |F|L) for edge length L and the fixed list F of budgets, rather than meet-in-the-middle in the fault budget. A suffix minimum over starting positions gives the earliest available robust end at each staircase threshold. Earlier eligible ends cannot hurt the next height test, so this is optimal **among these shifted partial-block receipts**. Positive certification at D and failure at D+1 are recorded for this subclass. The final D can never exceed the 4,331 integer-height bracket.

```
faults  appends  terminal prime
1 4329 354373
2 4326 354337
3 4323 354317
4 4321 354307
5 4318 354259
6 4310 354163
7 4308 354143
8 4306 354121
15 4290 353921
21 4262 353621
31 4236 353237
64 4095 351457
95 4033 350741
```

```js
function phaseFrontier(F,anchor=299993,limit=400000) {
const bad=new Uint8Array(limit+1),P=[];for(let p=2;p<=limit;p++)if(!bad[p]){if(p>2)P.push(p);if(p*p<=limit)for(let j=p*p;j<=limit;j+=p)bad[j]=1;}
const L=P.indexOf(anchor),S=2**Math.ceil(Math.log2(L+1));
const Z=Uint8Array.from({length:S},(_,k)=>k<=L?((P[L-k]-1)/2)&1:0);
const R=F.map(()=>new Int32Array(L+2).fill(L));
for(let B=S;B>=1;B>>=1){
 for(let s=0;s<=L;s+=B){
  const end=Math.min(B,L-s+1);
  function record(skip,mode,p){
   if(skip>=end||s+skip===0)return;
   const C=new Int32Array(p||1),C2=mode===2?new Int32Array(p):null;
   const hist=mode===1?new Int32Array(B/p+2):null;
   if(hist)hist[0]=p;
   let d=0,d2=0,at=0,par=0,mn=0;
   for(let j=0;j<end;j++){
    if(!p)d+=Z[s+j];
    else{
     const z=j&(p-1),u=C[z],v=Z[s+j]?1:-1;
     if(u*v<0)d++;
     C[z]=u+v;
     if(hist){
       const u0=Math.abs(u),u1=Math.abs(u+v);
       hist[u0]--;hist[u1]++;
       if((u>0)!==(u+v>0))par^=1;
       mn=Math.min(mn,u1);while(!hist[mn])mn++;
     }
     if(C2){const u2=C2[z], v2=(j&p)?-v:v;if(u2*v2<0)d2++;C2[z]=u2+v2;}
    }
    const dist=hist?d+(par?mn:0):C2?Math.min(d,d2):d;
    if(j>=skip)while(at<F.length&&dist>F[at]){const T=R[at++],e=s+j-1;
      T[s+skip-1]=Math.min(T[s+skip-1],e);}
    if(at===F.length)break;
   }
  }
  record(0,0,0);
  for(let p=1;p<B;p*=2){
    record(p,0,p);
    if(p>=4)record(p-1,1,p);
    if(p>=4)record(p+1,2,p);
  }
  if(B>=4)record(B-1,1,B);
 }
 if(B>1)for(let s=0;s<S;s+=B)for(let j=0;j<B/2;j++)Z[s+B/2+j]^=Z[s+j];
}
for(const T of R)for(let i=L-1;i>=0;i--)T[i]=Math.min(T[i],T[i+1]);
function receipt(f,D){const T=R[F.indexOf(f)],out=[];let end=-1;for(const h of [-1,-1,0,0,3,3]){const q=Math.max(end,h)+D;end=T[q]??L;if(end>=L)return null;out.push([q,end]);}return out;}
return F.map(f=>{let lo=1,hi=4332;while(hi-lo>1){let m=(lo+hi)>>1;if(receipt(f,m))lo=m;else hi=m;}return [f,lo,P[L+lo],receipt(f,lo),receipt(f,hi)];});
}
const F=[1,2,3,4,5,6,7,8,15,21,31,64,95];
const E=[4329,4326,4323,4321,4318,4310,4308,4306,4290,4262,4236,4095,4033];
const out=phaseFrontier(F);
if(out.some((x,i)=>x[1]!==E[i] || !x[3] || x[4]))throw Error("phase frontier");
console.log(out);
```

The [guarded-computation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md) distinguishes actual source marks from an overcovering cone. Three archive draws that informed the scan: [periodic Pascal syndrome](https://github.com/eliottcassidy2000/math/commit/4b7650bfa11d67a6aa64065a4c0fe6b6a62e0c3b) suggests keeping the missing low-order prefix as free coordinates; [endpoint-mixture obstructions for larger butterflies](https://github.com/eliottcassidy2000/math/commit/1139c623068d192514a9e57aa6ec7e1e5cdef55a) cautions against replacing shared marked coordinates by independent sensors; [the token-cover characterization of butterfly certificates](https://github.com/eliottcassidy2000/math/commit/b0a7b84c99873cd94775f3da80b73dd8ee39b705) suggests tracking the exact supporting coordinate set, rather than just counting transformed ones. This verifies a finite genuine-prime rectangle, not unlimited reentry.
