# Consecutive pair reads on a Rule 30 tournament pivot recover phase

The [right-edge odometer](https://github.com/eliottcassidy2000/math/blob/1c57c70210b839d62119fe159971ed117902d7a7/01-canon/theorems/THM-3458-rule30-right-edge-2-adic-odometer-and-moving-observer-boundary.md) is a time clock, but knowing its period does not tell us how many physical reads distinguish its phases. Use the opposite-wing arcs of the [folded cone](https://app.slack.com/archives/C0CR5PHT4LR/p1796962682784629) and compare the [named pair-difference instrument](https://github.com/eliottcassidy2000/abstract-structures/blob/9c81a8fd5200444d3917e92aea05753be0f484f3/abstract-concepts/gilbreath-moment-adaptive-fault-and-pair-read-budgets.md).

**Result.** At the single marked left vertex −41, **51 consecutive arc reads** are necessary and sufficient to identify the right time modulo 131,072, once the opposite endpoint is on the right register (time ≥41). Equivalently, **50 consecutive XORs of adjacent arcs** identify time modulo 65,536, and one ordinary arc supplies the remaining bit. The comparable Rule 90 pivot requires 65,536 consecutive arc reads. This is a fixed-column phase statement, not a statement about the moving center or unmarked tournaments.

## Why the exact two read budgets differ by one

Let N=2^m, let a be the least bit at which the Rule 30 packed state at time N differs from the seed, and write x(t) for that bit in the orbit. Triangularity implies that its lower drivers have returned after N. The N-step map on bit a therefore flips it wherever it occurs on this orbit: x(t+N)=1−x(t). The adjacent-XOR word w(t)=x(t+1) XOR x(t) is N-periodic, and its weight over one period is odd, because the XOR telescopes. A binary cyclic word of length a power of two with odd weight has no shorter period.

Let L be the smallest length for which the N cyclic factors of w are all distinct. Then L pair reads determine the phase modulo N; the first bit lifts it to the unique phase modulo 2N. Conversely, if two length-(L−1) derivative factors agree, both initial arc values can independently be chosen by picking the lift of each phase. Some two lifts then have identical length-L ordinary factors. Thus the least number of consecutive ordinary reads is exactly L+1. In the folded tournament all arc reads are physically literal when t≥a: the arc from −a to +t reads the a-th bit from the right edge. Every phase has such representatives.

In the Rule 90 right register the shift update is multiplication by 1+X² over F₂. Collapse the even spatial coordinates to get multiplication by 1+X, so the physical a=2N pivot is bit m of time by Lucas. Its derivative is a single pulse per N. For N≥2 the exact derivative window length is N−1: at length N−2 two phases see no pulse, and at N−1 the all-zero word and every possible pulse location are distinct. This is why equal clock periods do not imply similar read costs.

## Exact replay to m=16

The shortest derivative-window lengths for m=0,…,16 are
```
0,1,3,4,9,10,17,18,21,36,34,35,38,42,44,49,50
```
They are not monotone. At m=16 the pivot is 41, the half-period toggle weight is 49197, and derivative factors of length 49 agree at phases 3892 and 20465. Length 50 separates all phases. These equal factors also certify the lower bound for ordinary arc reads after lifting, not merely for the XOR observer.

```js
const F=x=>(x^((x<<1n)|(x<<2n)))&((1n<<90n)-1n);
const want=[0,1,3,4,9,10,17,18,21,36,34,35,38,42,44,49,50];
function pivot(x){const z=x^1n;return (z&-z).toString(2).length-1;}
function collision(w,k){
  const n=w.length, mask=(1n<<BigInt(k))-1n, seen=new Map;
  let x=0n;for(let j=0;j<k;j++)x=(x<<1n)|BigInt(w[j]);
  for(let i=0;i<n;i++){
    if(seen.has(x))return [seen.get(x),i];
    seen.set(x,i);
    x=((x<<1n)|BigInt(w[(i+k)%n]))&mask;
  }
  return null;
}
let state=1n,t=0;
for(let m=0;m<want.length;m++){
  const n=2**m,L=want[m];
  while(t<n){state=F(state);t++;}
  const a=pivot(state),w=[];let x=1n;
  for(let i=0;i<n;i++){const y=F(x);w.push(Number(((x^y)>>BigInt(a))&1n));x=y;}
  if(collision(w,L)||(L>0&&!collision(w,L-1)))throw Error("window "+m);
  if(m===16){
    const [i,j]=[3892,20465];
    if(a!==41||w.reduce((a,b)=>a+b,0)!==49197||
       !Array.from({length:49},(_,k)=>w[i+k]===w[j+k]).every(Boolean))throw Error("witness");
  }
}
```

This is an exact finite comparison, not an asymptotic upper bound for Rule 30. A future useful test is the shortest window robust to a missed arc or a wrong report; physical errors in ordinary arcs and in pair-XOR reports are different models.

## Faults in ordinary arc reports: 56 for one erasure, 62 for one lie

A fixed contiguous run can survive one flagged erasure iff its phase words have minimum Hamming distance at least two. One unflagged wrong bit is correctable iff that distance is at least three. At pivot 41 the exact lengths are **56** and **62**, not just the noiseless 51 plus the number of faults. At length 55 the phases 77,808 and 58,915 differ at only one site. At length 61 the phases 25,800 and 7,059 differ at only two.

For an exact upper certificate without comparing all phase pairs, divide each length-L word into k+1 contiguous chunks. Two words at Hamming distance ≤k must agree exactly on at least one chunk, so only compare pairs in those buckets. The following runs after, or independently of, the previous replay (wrap it in a scope if combining the programs).

```js
const N=131072,F=x=>(x^((x<<1n)|(x<<2n)))&((1n<<43n)-1n), w=[];
let x=1n;for(let i=0;i<N;i++){w.push(Number((x>>41n)&1n));x=F(x);}
function pop(x){
  x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);
  return (Math.imul((x+(x>>>4))&0x0f0f0f0f,0x01010101)>>>24);
}
function bad(L,k){
  let x=0n; const W=[],M=(1n<<BigInt(L))-1n;
  for(let j=0;j<L;j++)x=(x<<1n)|BigInt(w[j]);
  for(let i=0;i<N;i++){W.push(x);x=((x<<1n)|BigInt(w[(i+L)%N]))&M;}
  const A=Uint32Array.from(W,v=>Number(v&0xffffffffn)),
        B=Uint32Array.from(W,v=>Number(v>>32n));
  for(let j=0;j<=k;j++){
    const s=BigInt(Math.floor(j*L/(k+1))), e=BigInt(Math.floor((j+1)*L/(k+1))),
          mask=(1n<<(e-s))-1n, heads=new Map(), prev=new Int32Array(N).fill(-1);
    for(let i=0;i<N;i++){
      const key=Number((W[i]>>s)&mask);let z=heads.get(key)??-1;
      prev[i]=z;heads.set(key,i);
      for(;z>=0;z=prev[z])if(pop(A[i]^A[z])+pop(B[i]^B[z])<=k)return [i,z];
    }
  }
  return null;
}
function dist(i,j,L){let d=0;for(let z=0;z<L;z++)d+=w[(i+z)%N]^w[(j+z)%N];return d;}
if(bad(56,1)||bad(62,2)||dist(77808,58915,55)!==1||dist(25800,7059,61)!==2)
  throw Error("fault budget");
```


## Exact chronological adaptive budget

The [balanced-prefix replay](https://github.com/eliottcassidy2000/math/blob/4546e6d6f5da00bfb2bea5134494649f7fb52660/research/rule30-pivot41-exact-adaptive-phase-budget-and-erasure.md) drops the exact worst-case budget from 51 consecutive fixed reads to 17 adaptive reads (18 with a flagged erasure). The query offsets are strictly increasing, and no branch rereads an offset. A first read orients the half-period involution; every later read halves the remaining normalized fiber. This does not settle the optimal fixed bank.
