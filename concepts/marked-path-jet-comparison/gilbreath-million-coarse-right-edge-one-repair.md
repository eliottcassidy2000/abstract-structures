# A million coarse right edges with one exact repair

Use the [conditioned-mass transfer and replay](https://github.com/eliottcassidy2000/abstract-structures/blob/14c21ddd2454baa768fd0e58bfee94641c77aab6/concepts/marked-path-jet-comparison/gilbreath-coarse-right-edge-conditioned-mass.md) on the first 1,048,576 appends from prime 3, ending at 16,290,089. At each step keep the entering half-gap exact; report the previous edge's 0/1 drivers exactly, and for every other driver report only floor(d/4) and d mod 2. The resulting independent choices are exact for 2 and 3, and offer two magnitudes for any report from d>=4. Retain at most 151 new edge vertices (150 old drivers). Compare also the next actual half-gap to the resulting guaranteed aperture.

The finite replay has zero failures of the within-window overload and next-gap checks. Of 10,229,634 nonbinary driver reports, 5,732,879 allow two choices. There is exactly **one binary-exit failure**: append 733,726 ending at **11,116,333**. There the entering half-gap is 13, and the possible terminal heights are {0,2}. Read the old driver at zero-based depth **139** exactly: its report was {4,6}, and it is **4**. The terminal set becomes {0}. This is the only individual exact reveal within the 150-driver window that repairs the failure. A separate one-bit repair is to keep one more old driver at this edge: the depth-150 driver is binary and equals 1, and maps both 0 and 2 to 1. The surcharge is therefore one bit at one edge, choosing either the named ambiguity bit or the additional tail bit. Revealing the named bit reduces the number of ambiguous occurrences by one. The coarse reports describe the old edge, not the raw consecutive-prime gaps.

For rigor about tail induction: first perform a scan that certifies edges locally (whether or not the preceding edge has been certified). Then use the single repair. Narrowing a choice cannot injure either mass inequality, so every edge now passes all three tests. By induction the old edge is binary beyond its retained window, and the new one exits binary; hence uninspected deeper drivers are never overloads. The independence assumption is an overapproximation of the old-edge reports within each append, not a claim that the relaxed tapes can all occur jointly or arise from primes.

This is stronger coarsening of the edge magnitudes than the fully observed [sharp 151-entry budget](https://github.com/eliottcassidy2000/math/blob/9828de10f4cba8509585559588dd4059efb6f739/research/cauchy-gilbreath-million-right-edges-sharp-146-and-151.md) but differs from [the older raw parity-packet model](https://github.com/eliottcassidy2000/math/blob/bca53344804611631af7cc8089aae6fab04a2a7b/research/riemann-gilbreath-million-five-parity-packets.md). Neither a fixed wheel nor a binary entry itself guarantees renewal, as [Euclid's dyadic mass collapse](https://github.com/eliottcassidy2000/math/blob/256d55d3f9c68f1fced410612a7a6587032fd0e5/research/euclid-gilbreath-dyadic-mass-collapse-through-any-wheel.md) shows. The natural next test is to certify the side of a quartet directly from coarser *raw* inputs or isolate the handful of raw reports that force it.

## Replay
Copy the definition of audit from the prior note, and run this tail instead.
```js
const quartet=d=>{const a=Math.max(2,d&~3),b=(d&~3)+3;return[a+((a^d)&1),b-((b^d)&1)];};
const r=audit(1048576,151,quartet);
console.log(r);
if(r.fail!==1 || r.failCooling!==1 || r.failMargin || r.failCap ||
   r.hid!==5732879 || r.total!==10229634 || r.last!==16290089 ||
   r.first[0][1]!==11116333) throw Error("census");
const x=13,d=[15,3,9,2,6,1,5,2,1,2,0,1,1,0,0,0,0,0,1,0,1,1,1,1,1,1,0,1,0,1,0,0,0,1,1,0,1,1,0,1,1,1,0,0,0,1,0,0,1,0,1,1,1,1,0,1,1,0,1,0,1,1,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,1,1,1,1,0,0,0,1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,1,1,1,1,0,0,1,1,0,1,1,0,1,1,1,1,1,0,0,1,1,0,0,1,1,0,0,0,1,1,1,1,1,4,4,0,0,3,3,0,0,0,1,0,0,1];
function exit(W,exact=-1){
 let l=x,u=x;
 for(let i=0;i<W-1;i++){
  const [a,b]=(i===exact||d[i]<=1)?[d[i],d[i]]:quartet(d[i]);
  const L=l-b,U=u-a;
  l=L<=0&&U>=0?(L&1):Math.min(Math.abs(L),Math.abs(U));
  u=Math.max(Math.abs(L),Math.abs(U));
 }
 return [l,u];
}
if(JSON.stringify(exit(151))!=="[0,2]" || d[139]!==4 ||
   String(d.slice(0,150).map((_,i)=>i).filter(i=>exit(151,i)[1]<=1))!=="139" ||
   String(exit(152))!=="1,1" || d[150]!==1) throw Error("repair");
```
