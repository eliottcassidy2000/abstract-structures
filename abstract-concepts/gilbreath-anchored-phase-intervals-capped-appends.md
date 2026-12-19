# Pin the entrance phase, then propagate integer intervals

At the actual prime 299,903, prescribe even half-gaps (equivalently, gaps divisible by 4) for the next block, with half-gaps at most 64. A two-endpoint interval calculation certifies **all of the first 12,143 appends**, independently of their unknown magnitudes. The first index at which this particular rectangular certificate does not close is 12,144. There the calculated endpoint interval is {0,2}; this is **not** an exhibited hot apex. No claim is made that an actual consecutive-prime run of that length and cap begins at this anchor.

## The entrance-state test

Start from the [ordered hot-path card](https://github.com/eliottcassidy2000/abstract-structures/blob/8f507c8d7cc7d253b0c424d2189fbeef81db81e0/abstract-concepts/gilbreath-ordered-hot-path-cooling-265-appends.md) and the [common-cutoff phase obstruction](https://github.com/eliottcassidy2000/math/blob/40b0f249a8c776fc327a26c89a2e7ba1a1c0748d/research/cauchy-gilbreath-cooling-syndrome-reachability-and-sharp-three-phase-test.md). Write x_j(t) for the depth-t height on appended edge j, and x_0(t)=B(t) for the actual old edge. Then x_j(t+1)=|x_j(t)-x_(j-1)(t)|. Over F2 the fixed-depth map from the append bits is affine with unit lower triangular matrix (I+L)^t, where L is the one-place shift to the next edge. Thus a specified vector of named depth-t parities, not merely a residue of the endpoint prime, determines the launch parity vector on exactly these columns. It is legitimate to condition on a prescribed valuation run, or on a measured syndrome; merely cooling to a universal cutoff does not let one discard any phase.

At depth zero put x_j(0) in the arithmetic interval [l_j,u_j]_2 of the prescribed parity, with endpoints as far apart as the cap permits. Keep the true old B pointwise. If the two parent intervals are [l,u]_2 and [L,U]_2, let a=l-U and b=u-L. Their Cartesian difference is exactly [a,b]_2. On folding by absolute value, its upper endpoint is max(|a|,|b|); its lower endpoint is min(|a|,|b|) unless [a,b] contains 0, when it is a mod 2 in {0,1}. This is the exact image of the Cartesian product, and therefore a safe overapproximation even though actual parents need not vary independently. No phase is re-chosen at a later column or time. Complexity is O(Nr) time and O(N) space for height N and r appends.

Here N is the original edge length. If every column up through r has upper endpoint at most 1 at depth N, the whole later staircase is binary by absolute-difference closure on {0,1}. This covers every newly reached apex in order. In the original prime difference array, the leading cell starts at 1 and meets only even entries from the odd-prime subarray; feeding it a half-height 0 or 1 preserves that 1. The calculation is a forward guard at this specific anchor, not a proof of indefinitely renewed guards.

## Exact replay

```js
const X=299903,H=64,A=new Uint8Array(X+1),P=[];
for(let p=2;p<=X;p++)if(!A[p]){
 if(p>2)P.push(p);
 for(let q=p*p;q<=X;q+=p)A[q]=1;
}
const N=P.length-1,B=new Uint8Array(N);
for(let j=1;j<P.length;j++){
 let h=(P[j]-P[j-1])/2;
 for(let t=0;t<j;t++){const x=h;h=Math.abs(h-B[t]);B[t]=x;}
}
if(N!==25987 || B.slice(8).some(x=>x>1))throw Error("wrong anchor");
function run(bit, width){
 const ls=[B,new Uint8Array(N+1),new Uint8Array(N+1)];
 const us=[B,new Uint8Array(N+1),new Uint8Array(N+1)];
 let old=0,latest=-1;
 for(let j=1;j<=width;j++){
   const s=1+(j&1), L=ls[old],U=us[old],l=ls[s],u=us[s];
   l[0]=bit(j);u[0]=H-((H-l[0])&1);
   if(u[0]>1)latest=Math.max(latest,0);
   for(let t=0;t<N;t++){
     const a=l[t]-U[t],b=u[t]-L[t],aa=Math.abs(a),bb=Math.abs(b);
     l[t+1]=a<=0&&b>=0?a&1:Math.min(aa,bb);
     u[t+1]=Math.max(aa,bb);
     if(u[t+1]>1)latest=Math.max(latest,t+1);
   }
   if(u[N]>1)return {certified:j-1, first:[j,l[N],u[N]]};
   old=s;
 }
 return {certified:width, cutoff:latest+1};
}
console.log(run(()=>0,12144)); // {certified:12143, first:[12144,0,2]}
console.log(run(()=>0,4000)); // {certified:4000, cutoff:9102}
console.log(Array.from({length:8},(_,m)=>run(j=>(m>>(j-1))&1,3).cutoff));
// [126,135,134,155,125,134,133,157]
```

The last row gives safe cutoffs, not minimal ones. Exact three-edge enumeration finds [113,107,128,146,111,106,127,143], so ignoring correlations between integer parents can cost up to 28 depths in that check. For width 4,000 and the all-even phase, the older ordered-path test with exact phase weights cut off at 9,525. The interval calculation uses both diagonal and vertical parent information and reduces this to 9,102. Conditioning on a real launch word, then retaining correlations only near the few loose intervals, is a possible next step.

## Replay on a genuine prime phase word

Sieve through 360,000. Read only the parities of the first 4,000 half-gaps after 299,903, through prime 350,179. All 4,000 gaps have half-height at most 43 (verified separately). Use the old edge ending at 299,903 and feed that observed phase word to the same cap-64 algorithm. The resulting certified absolute cutoffs at widths 1, 3, 99, 281, 1,000, 2,000, 4,000 are respectively 96, 135, 489, 941, 2,611, 4,804, 9,072. Thus these actual apices are covered by a certificate robust to *every* replacement of their half-gaps in [0,64] preserving their individual parities. To replay, build a second prime list up to 360,000 (do not change the old edge), find i with P[i]=299903 in that list, and use `run(j=>((P[i+j]-P[i+j-1])/2)&1,4000)`. Result: `{certified:4000,cutoff:9072}`.

Neither this observed 4,000-bit phase word nor the all-even scenario proves a bound for arbitrary phases or a transfer to a prescribed distant prime endpoint. The interesting missing step is a uniform guarantee from substantially fewer phase reads.
