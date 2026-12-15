# Gilbreath packets with arbitrary boundary traces: Pascal transport and a prime counterexample to parity lifting

Start with the [exact constant-(1,1) suffix test](https://github.com/eliottcassidy2000/math/blob/70ade7a1a7610ac3d21c69952a8474594c8dc342/research/gilbreath-two-endpoint-packet-realizability.md) and [exact-carry prime replay](https://github.com/eliottcassidy2000/math/blob/4971ca816d0dc5af9ee8c3b280ce77df481b27be/research/gilbreath-prime-tape-live-packet-carry-test.md). These separate two conditions: the initial binary suffix must pass its congruence and the incoming integer must equal one. The atlas's [marked Witt heads vs higher digits](witt-head-projection-and-three-line-vanishing.md) suggests asking which boundary observations survive reduction and where a lift fails. The concrete tests here are an arbitrary-trace solution and an actual consecutive-prime false positive at the adaptive cut.

## Exact finite trace transport

Let b_j (0 <= j < L) be the initial suffix over F2; c_s the incoming carry bit at update s+1 (s starts at zero); and r_t the terminal carry after t updates. Even for true integer rows these are exact parity relations, since |u-v|=u+v mod 2. The update is prefix XOR: y_i=c_s+sum_(j<i) b_j. Over F2,

    r_t = sum_(0<=j<L) binom(L+t-2-j,t-1)b_j
        + sum_(0<=s<t) binom(L+t-1,t-1-s)c_s.

The terminal address after t updates is L+t-1. A unit at location j in the first row gives binom(i-j-1,t-1) at i in its downstream cone, by summing the strict prefix t times; a carry impulse starts as an all-ones word and gives binom(i,t-1-s) by the same hockey-stick sum. Every parent used is within the preceding, shorter row. The coefficient of c_(t-1) is one, so for every initial suffix and desired terminal word there is exactly one incoming parity trace that produces it. Checked at 18,096 terminal entries, including widths below and above the time horizon.

For T <= L the T-by-L matrix taking the initial suffix to the terminal word also has rank T: use its T rightmost columns. Number these from the right by k=0,...,T-1; row t evaluates binom(k+t-1,t-1). Successive forward differences in k give a unit triangular evaluation with diagonal one by Pascal's identity. Thus if exactly k incoming bits are unobserved, a prescribed terminal word is realizable by precisely 2^(L-T+k) initial suffixes (for any values of the remaining observed incoming bits). The carry matrix is invertible; the k unobserved columns span a k-dimensional subspace, and the suffix map is onto. With no carries observed, the terminal word imposes no constraint at all on the initial suffix. This is a one-axis confluent phenomenon related to [ordered Ferrers Hasse reads](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bfc7ad1f38045594ec91cdf5cd5a847f7bcc51e4/sources/heraclitus-project11-ferrers-confluent-rank-and-diagonal-charts-20261215.md), not an assertion about the released arithmetic chart or integral Smith precision.

## Actual prime tapes: the position of the cut matters

Through 200,000, at the original fixed starting widths 64, 256 and 512 and also 8, 16 and 32 (with L >= 2W), the odd incoming trace and unit incoming trace gave the same joint counts for each tested duration 1, 2, 4 and 8. That equivalence fails when the initial cut is put directly after the last entry greater than one, requiring at least eight binary suffix entries and then keeping the cut fixed for the packet.

    duration                  1     2    4   8
    suffix only            9004  4487 1087  75
    also all carries odd   4488  1161   66   0
    also all carries one   3678   810   36   0

There are 17,965 eligible adaptive-cut starts. The first one-step false positive is already at consecutive primes 113 and 127: the width-27 initial suffix starts at depth 1 and has even weight. The next half gap is 7; its predecessor at depth zero is 2 from 109→113. The new depth-one incoming integer is |7−2|=5. Its parity is one, and the terminal parity is the required one, but the integer packet is not binary at the cut. The unsolved arithmetic obligation is controlling the excess incoming height at cuts where the suffix is long enough and the packet is useful, not just controlling terminal parity.

## Three independent archive checks

- [Rooted tournament necklaces](https://github.com/eliottcassidy2000/math/blob/d93519e3cb85a1e33b1e1a21a609d476567283ce/05-knowledge/results/session103_words_necklaces_20261029/necklaces/results.json): order-six unique-cycle roots split 48 to 8 after rotations; to compare boundary marks one must retain the named start, not just the orbit.
- [Reciprocal Latin fringe](https://github.com/eliottcassidy2000/math/blob/341cefbc8f8c2786d7bc8eb50c6bad91227de537/05-knowledge/results/105_latin_reciprocal_fringe_20261130/README.md): individual forward and inverse tests still allow 5^40 translations; a composition eliminates them. Here the free incoming bits likewise survive separate observation of the output, but a specified joint trace fixes them.
- [Tournament polyhedral score shells](https://github.com/eliottcassidy2000/math/blob/17f79bf9aeaef2be2aee27de08e87edaadb23a7c/05-knowledge/results/camion_busch_gaps_polyhedra_collatz_20261002.md): a shell is an exact score summary, not a single orientation (the strong order-four shell has multiplicity four per score vector). Similarly one boundary parity need not select one integer height, even though the marked parity transport itself is exact.

## Exact adaptive-cut replay

```js
function audit(N=200000) {
 const s=new Uint8Array(N+1),P=[];for(let p=2;p<=N;p++)if(!s[p]){P.push(p);for(let j=p*p;j<=N;j+=p)s[j]=1;}
 const Ws=[0],Ts=[1,2,4,8], A=new Int32Array(P.length);
 const banks=Ws.map(W=>({W,n:0,possible:[0,0,0,0],odd:[0,0,0,0],unit:[0,0,0,0], maxOdd:new Int32Array(4),pending:[],firstFalse:null}));
 const powers=[1];for(let j=1;j<512;j++)powers[j]=(powers[j-1]^(powers[j-1]<<1))&255;
 let L=0;
 for(let i=2;i<P.length;i++){
  let x=(P[i]-P[i-1])/2,hot=-1,mask=0;
  for(let j=0;j<L;j++){const old=A[j];A[j]=x;if(x>1){hot=j;mask=0;}else if(x)mask^=1<<(j&7);x=Math.abs(x-old);}
  if(x>1)throw Error('apex');if(x)mask^=1<<(L&7);A[L++]=x;
  for(const b of banks){
   for(const a of b.pending){
    a.t++;const c=A[a.m];a.odd &&= !!(c&1);a.unit &&= c===1;a.max=Math.max(a.max,c);
    const k=Ts.indexOf(a.t);
    if(k<0 || a.t>a.good)continue;
    if(a.odd){b.odd[k]++;b.maxOdd[k]=Math.max(b.maxOdd[k],a.max);}
    if(a.unit)b.unit[k]++; else if(a.odd&&!b.firstFalse)b.firstFalse={start:a.prime,end:P[i],depth:a.m,t:a.t,height:a.max,width:a.w};
   }
   b.pending=b.pending.filter(a=>a.t<8&&a.odd&&a.t<a.good);
   if(i+8>=P.length)continue;const m=hot+1,w=L-m;if(w<8)continue;let syn=1^powers[(w-1)&7];for(let j=0;j<8;j++)if(mask&(1<<((m+j)&7)))syn^=powers[j];b.n++;
   let good=0;
   for(let k=0;k<Ts.length;k++)if((syn&((1<<Ts[k])-1))===0){b.possible[k]++;good=Ts[k];}
   if(good)b.pending.push({m,good,t:0,odd:true,unit:true,max:0,prime:P[i],w});
  }
 }
 return banks.map(({pending,maxOdd,...b})=>({...b,maxOdd:[...maxOdd]}));
}
console.log(audit());
```
