# Rule 218: exact separation on two ordered parity rails

For finite binary seeds, Rule 218 differs from Rule 90 only when an old row contains 111. A new exact subclass bound comes from when that triple is forced by **extreme occupied sites**, not merely by population or the nearest pair of sites. It complements the [general finite bound](https://github.com/eliottcassidy2000/math/blob/19781d8d317477264fc4fdeec874e4ae58d0d62b/research/hadamard-rule218-all-mixed-seeds-stationary-110-wall.md) and the [first shielding formula](https://github.com/eliottcassidy2000/abstract-structures/blob/bc99b345f8ac21eacfd887746b202a74cdb329a0/abstract-concepts/rule218-first-contact-rim-shielding.md).

Assume both parities are occupied, but all occupied sites of one parity are left of all occupied sites of the other (translate or reflect if needed). Let (a) be the rightmost seed on the left rail, (b) the leftmost seed on the right. Put (b-a=2d+1) and (i=a+d), using time 0 for the seed. Bits outside the seed are zero.

* At output row (d+2), the first possible mismatches lie at (i,i+1). The respective indicators are ((d+1 mod 2) XOR x_{a-2}) and ((d+1 mod 2) XOR x_{b+2}).
* If both are zero, separation is certain at row (d+3), at least at (i,i+1). There are also mismatches at (i-1) and (i+2) exactly when (binom(d+2,2) mod 2) differs from (x_{a-4}) and (x_{b+4}), respectively. There are no other mismatches at the first separating row.

In particular, for fixed diameter (D=2m+1) in this class the last possible separating row is (m+2+(m mod 2)), attained **only by the two-pulse seed** (up to translation). This is not a result for arbitrary interleaved rails.

## Edge computation

At time (d) the two nearest cone edges give adjacent occupied sites (i,i+1), with zero flanks. Earlier overlap cannot give a triple. At time (t=d+1) the extreme lane endpoints are (i+1) and (i); the only candidates for a triple center are (i) and (i+1). The first interior Pascal coefficient on each rail has parity (t mod 2), and the next physical input two sites behind its inward endpoint contributes with coefficient one. These are exactly the two first tests.

At (t=d+2) the lane endpoints are (i+2) and (i-1). After both first tests were shielded, switching the parity of (t) makes the first interior coefficients on both rails equal one. This fills the middle two triples. The next coefficient is (inom t2) plus ((t mod 2)x_{a-2}+x_{a-4}) over the binary field on the left rail, and its mirror on the right. The mixed term vanishes because shielding fixed (x_{a-2}=x_{b+2}=(t-1) mod 2). The endpoints of the two cones rule out any other candidate center at this time. Applying Rule 218 reacts to these triples on the next update.

For the diameter result write (d=m-r), where (2r) is the sum of the two occupied rail widths. If (rge2), then (d+3<m+2). If (r=1), one rail must have exactly one extra bit two places behind the inward endpoint and the other rail none; at least one of the two first tests is nonzero, so the first separating row is (d+2=m+1). For (r=0) the two pulses give the stated maximum.

### Extension beyond separated rails

If a closest opposite-parity pair has its left member **rightmost in its own parity**, or its right member **leftmost in its own parity**, one still gets a triple by time (d+2). For the first case mark the left member's extreme descendant at (i) in row (d). There cannot be an occupied site of its parity at (i+4); the stationary 110 comparison placing its 11 at (i,i+1) expects one there. Its right flank's nearest defect is therefore at distance at most two. Apply the [marked-pair exit clock](https://github.com/eliottcassidy2000/math/blob/19781d8d317477264fc4fdeec874e4ae58d0d62b/research/hadamard-rule218-all-mixed-seeds-stationary-110-wall.md); mirror for the other case. For (d ≥ 1), if every first shielding test vanishes and this extremality condition holds, the first separating row is exactly (d+3), though the footprint can include other pairs.

The [atlas's chosen-mark distinction](../atlas/weil-foundations.md) matters here: two equally close seeds can have different flanking bits and hence different first contact. None of this settles a Rule 30 singleton prize or an integer Gilbreath assertion.

## Replay

~~~js

const T=x=>(x<<1n)^(x>>1n);
const hit=x=>x&(x<<1n)&(x>>1n);
const S=32;
let count=0, delayed=0;
for(let s=3;s<1<<19;s+=2){
 const left=[],right=[];for(let i=0;i<19;i++)if((s>>i)&1)(i&1?right:left).push(i);
 if(!right.length||left.at(-1)>right[0])continue;
 const a=left.at(-1),b=right[0],d=(b-a-1)/2,i=a+d;
 const f=j=>j<0||j>=19?0:s>>j&1;
 const A=f(a-2),B=f(b+2),g=d+1&1;
 let n=d+2, sites=[];
 if(g^A)sites.push(i);if(g^B)sites.push(i+1);
 if(!sites.length){
  n++;delayed++;const v=(d+2)>>1&1;
  if(v^f(a-4))sites.push(i-1);sites.push(i,i+1);if(v^f(b+4))sites.push(i+2);
 }
 let x=BigInt(s)<<BigInt(S),t=0;while(!hit(x)){x=T(x);t++;if(t>n)throw Error("no contact");}
 if(t+1!==n)throw Error(["time",s,n,t+1]);
 const z=hit(x), obs=[];for(let k=-10;k<30;k++)if(z>>BigInt(k+S)&1n)obs.push(k);
 if(obs.join()!==sites.join())throw Error(["footprint",s,obs,sites]);
 const D=right.at(-1),m=(D-1)/2, cutoff=m+2+(m&1);
 if(n>cutoff||(n===cutoff)!==(left.length+right.length===2))throw Error(["sharpness",s,n,cutoff]);
 count++;
}
console.log({count,delayed});
~~~
