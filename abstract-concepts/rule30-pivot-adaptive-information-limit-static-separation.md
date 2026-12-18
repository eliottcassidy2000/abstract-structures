# Rule 30 at pivot 41: adaptation meets the information bound, fixed shifts do not

In the folded-cone tournament, fix the left vertex −41. A physical read is the orientation of its arc to time t+s on the right, with t≥41 and an offset s we control. There are 131,072 phases. Following the [51/56/62 contiguous-read result](rule30-right-pivot-pair-differences-consecutive-phase-decoder.md), the distinct noncontiguous budgets are:

| Instrument | Clean phase budget |
|---|---:|
| Fixed consecutive offsets, one pivot | exactly 51 |
| Arbitrary fixed offsets, one pivot | between 18 and 29 |
| Adaptive offsets, one pivot | exactly 17 |
| Fixed probes at 17 different pivots, same right time | exactly 17 |

These are finite right-edge phase results, not the moving center or a claim about infinite randomness.

## One pivot, adaptive

Let w(t) denote the arc bit, N=131072 and L=N/2. We have w(t+L)=1−w(t). After one arc read w(t), every other read can be expressed as the difference w(t+s) XOR w(t), a function of t mod L. The exact replay recursively partitions the remaining phases into equal halves by trying allowed offsets until it finds a balanced read. It succeeds at all 65535 internal nodes, testing 214535 candidate splits during construction. A given phase uses only 16 of the selected relative reads, plus its original bit. A binary decision tree needs at least 17 bits for 131072 possibilities. There are no repeat reads on a path because a previously read bit is constant in that branch.

The same seeded balanced-tree search succeeds at every first-innovation pivot through the listed pivot 41, for half-periods 2^m with 0≤m≤16. This is a finite census; the replay below covers m=16.

## One pivot, fixed offsets

Seventeen fixed probes would have to produce every 17-bit word once. In particular all pairs of sign columns must be orthogonal. For a lag s let C(s)=Σ_t (−1)^(w(t)+w(t+s)). Orthogonality is C(s)=0, and the zero test may be taken modulo L because translating by L negates C. Two offsets differing by L cannot be chosen together.

The 147 nonzero zero-correlation lags modulo L form a graph: two lags are adjacent when their difference is also a zero lag. It has 30 edges and no triangles. Translating the first offset to zero, a pairwise orthogonal bank would therefore have at most **three** probes. This rules out a fixed 17-bit decoder. The Number Theoretic Transform evaluates the integer correlation exactly with prime modulus 786433>N; no approximation or float-rounding FFT is used. The replay also checks an explicit 29-probe bank (include the initial 0 offset).

There is a structural parity obstruction even without the census: on a half-period the number of disagreeing bits at lag s is congruent to s modulo 2, because translating the half-period across its endpoint complements exactly s bits modulo 2. Hence C(s)≡4s modulo 8 here. Pairwise orthogonal fixed probes must have offsets of the same parity. This applies to any binary antiperiodic word with half-period divisible by 4; the 147-lag graph uses the actual Rule 30 word.

## Changing the geometry of the read

For time modulus 2^(m+1), one can use 17 different pivots when m=16, all at the same right time. At scale i use the first bit a_i that differs from the seed after 2^i steps. By triangularity the 2^i-step map flips that bit on the orbit, and the bit has period 2^(i+1). Read the pivots in increasing scale: the first i bits pin t mod 2^i, and the next selects the lift. This proves fixed 17 for the multi-pivot chart without a search.

At the comparable single Rule 90 edge pivot, the word is constant on two antipodal half-periods. Each fixed offset introduces only two cyclic transitions, so n fixed offsets give at most 2n distinct signatures. The 65,536 contiguous probes are therefore also optimal over *all* fixed offsets. Adaptively the first probe gives a half-circle, and any surviving interval can be bisected by placing one of the two antipodal transitions at its midpoint. Rule 90 also needs exactly 17 adaptive probes. Thus nonlinearity saves drastically in fixed one-pivot instrumentation here, while it does not improve the clean adaptive information limit.

## Replay at pivot 41

```js
const N=131072,L=N/2,F=x=>(x^((x<<1n)|(x<<2n)))&((1n<<43n)-1n), w=new Uint8Array(N);
let x=1n;for(let i=0;i<N;i++){w[i]=Number((x>>41n)&1n);x=F(x);}
for(let i=0;i<L;i++)if(w[i]===w[i+L])throw Error("anti-period");
const P=786433;
function pow(a,k){let r=1;for(;k;k>>=1,a=a*a%P)if(k&1)r=r*a%P;return r;}
let root=2;while(pow(root,(P-1)/2)===1)root++;
function ntt(A,inv){
 for(let i=1,j=0;i<A.length;i++){let b=A.length>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j)[A[i],A[j]]=[A[j],A[i]];}
 for(let m=2;m<=A.length;m*=2){let z=pow(root,(P-1)/m);if(inv)z=pow(z,P-2);
 for(let i=0;i<A.length;i+=m){let f=1;for(let j=i;j<i+m/2;j++){let u=A[j],v=A[j+m/2]*f%P;A[j]=(u+v)%P;A[j+m/2]=(u-v+P)%P;f=f*z%P;}}}
 if(inv){let q=pow(A.length,P-2);for(let i=0;i<A.length;i++)A[i]=A[i]*q%P;}
}
const A=Int32Array.from(w,v=>v?1:P-1);
ntt(A,false);const R=Int32Array.from(A,(v,i)=>v*A[(N-i)%N]%P);ntt(R,true);
const Z=[];for(let i=1;i<L;i++)if(R[i]===0)Z.push(i);
const S=[0,41494,47275,31479,29144,65466,3401,51975,52754,6586,62016,48389,50613,47684,5394,35926,44871,15368,18078,62816,23773,23478,65473,29882,36978,41288,42519,13730,241],seenStatic=new Set();
for(let i=0;i<L;i++){let k=0;for(const s of S.slice(1))k=2*k+(w[(i+s)&(N-1)]^w[i]);if(seenStatic.has(k))throw Error("static collision");seenStatic.add(k);}
for(let p=2;p*p<=P;p++)if(P%p===0)throw Error("not prime");
const zero=new Set(Z),edge=Z.map(i=>Z.filter(j=>i<j&&zero.has(j-i)));
let E=0;
for(let i=0;i<Z.length;i++)for(let j=0;j<edge[i].length;j++){
 E++;
 for(let k=j+1;k<edge[i].length;k++)if(zero.has(edge[i][k]-edge[i][j]))throw Error("zero triangle");
}
if(Z.length!==147||E!==30)throw Error("orthogonality graph");
const mask=L-1, bit=(i,s)=>w[(i+s)&(N-1)]^w[i];
let state=374836, probes=0, failed=null;const seen=Array.from({length:17},()=>0), nodes=[];
const rng=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;};
function solve(A){
 if(A.length===1)return true;
 let target=A.length>>>1,start=rng()&mask,step=(rng()&mask)|1;
 for(let u=0,s=start;u<L;u++,s=(s+step)&mask){
  let a=0;for(let i=0;i<A.length;i++)a+=bit(A[i],s);probes++;
  if(a!==target)continue;
  const B=new Uint32Array(target),C=new Uint32Array(target);let j=0,k=0;
  for(const x of A)if(bit(x,s))C[k++]=x;else B[j++]=x;
  nodes.push([A.length,s]);seen[Math.log2(A.length)]++;
  return solve(B)&&solve(C);
 }
 failed=[A.length,Array.from(A).slice(0,30)];return false;
}
const ok=solve(Uint32Array.from({length:L},(_,i)=>i));if(!ok||probes!==214535||nodes.length!==65535)throw Error("adaptive tree");


```
