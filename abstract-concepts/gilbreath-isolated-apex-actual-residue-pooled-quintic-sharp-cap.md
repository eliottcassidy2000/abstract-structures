# Exact actual-residue cap for hiding the isolated apex from pooled quartic and quintic reads

**Result:** For 4,080 appended half-gaps after 159,999,997, the minimum cap that lets an isolated normalized apex flip at 3,977 survive actual site residues modulo 1,155, per-block moments 0–3, and the **pooled moments of degrees 4 and 5 on the 104-gap affected tail**, is **3,506**. This is strictly lower than [5,826 for quartic agreement on every block](https://github.com/eliottcassidy2000/math/blob/abd9efd27ab11e405802590fde1e3ed967de19f6/research/fermat-gilbreath-3977-quartic-block-and-pooled-quintic.md). The cap lies inside the previously certified integer-cooling range; the continuations are positive synthetic half-gaps with the actual residues, not necessarily prime gaps.

## Local precision bottleneck and compatible global profiles

Use the [known inverse support](https://github.com/eliottcassidy2000/math/blob/2fba1697604b9470ff41711f350908827faf1c77/research/littlewood-gilbreath-3977-isolated-apex-moment-obstruction.md): all eight parities in each of thirteen aligned blocks must change. Normalize the raw differences by M=1155. At cap 3506 or below they are odd and belong to {±1,±3}. The [four verified cubic-block profiles](https://github.com/eliottcassidy2000/math/blob/091bb51a4852b43bb6a3d34f5da9d7f7a747f40c/research/riemann-gilbreath-3977-cap4m-pooled-moment-cutoff.md), in the ordering for this note, are A, B, -A, -B with
```
A = (-1, 1, 3,-3,-3, 3, 1,-1)
B = (-1, 3,-3, 1, 1,-3, 3,-1)
```
At a position with least positive half-gap residue h, a coefficient c requires maximum at least h+M|c|, attained by the two choices h+M max(0,c) and h+M max(0,-c). The third block has a residue h=41 at a coordinate of magnitude 3 in **both** profiles; its minimum is 3506 either way (zero-based block index 2, local coordinate 2). This is a local lower bound even when the other blocks can differ arbitrarily.

For the matching upper bound, use zero-based profile indices
```
2,2,0,0,0,1,1,2,2,3,1,2,0
```
on the thirteen blocks, leaving the rest unchanged. The moments 4 and 5 of this vector of differences, indexed by 8j+i on the tail, are both zero. The required cap is exactly 3506. The cap is below the [8192 certified cooling range](https://github.com/eliottcassidy2000/math/blob/3e495bb6131d3659732ead8a0e26d8d379ef5b18/research/littlewood-gilbreath-3976-4081-two-anchors-lucas-cliff.md) used for this anchor. The integer claim imports that cooling result; no prime adjacency is asserted. The previously proved pooled-bit separation with a sixth binomial moment remains a distinct observation.

This JavaScript replay regenerates the actual residue labels by a segmented sieve and finds a matching witness by joining opposite pooled moment vectors. For case indices 0,1,2 it outputs the caps with no extra pooled read, pooled fourth only, and both fourth and fifth:
```js
console.log((() => {
const M=1155,N=4080,start=159999997,end=160076647;
const pr=Array.from({length:Math.floor(Math.sqrt(end))+1},()=>true);pr[0]=pr[1]=false;for(let i=2;i*i<pr.length;i++)if(pr[i])for(let j=i*i;j<pr.length;j+=i)pr[j]=false;
const yes=Array(end-start+1).fill(true);for(let i=2;i<pr.length;i++)if(pr[i])for(let j=Math.ceil(start/i)*i;j<=end;j+=i)yes[j-start]=false;
let g=[],last=start; for(let j=start+1;j<=end;j++)if(yes[j-start]){g.push((j-last)/2);last=j;} if(g.length!==N||Math.max(...g)!==75)throw Error('gaps');
const A=[[-1,1,3,-3,-3,3,1,-1],[-1,3,-3,1,1,-3,3,-1]];A.push(...A.map(w=>w.map(x=>-x)));
const B=Array.from({length:13},(_,b)=>A.map(w=>[Math.max(...w.map((x,i)=>M*Math.abs(x)+g[3976+8*b+i])),...Array.from({length:3},(_,d)=>w.reduce((s,x,i)=>s+x*(8*b+i)**(d+4),0))]));
let best=Array(3).fill(1e9),wit=[];
const R=[new Map(),new Map(),new Map()];for(let n=0;n<4**7;n++){let v=n,c=0,a=0,b=0;for(let j=0;j<7;j++,v>>=2){const x=B[6+j][v&3];c=Math.max(c,x[0]);a+=x[1];b+=x[2];}['',a+'',a+','+b].forEach((k,i)=>{if(!R[i].has(k)||R[i].get(k)[0]>c)R[i].set(k,[c,n])});}
for(let n=0;n<4**6;n++){let v=n,c=0,a=0,b=0;for(let j=0;j<6;j++,v>>=2){const x=B[j][v&3];c=Math.max(c,x[0]);a+=x[1];b+=x[2];}['',(-a)+'',(-a)+','+(-b)].forEach((k,i)=>{const q=R[i].get(k);if(q&&Math.max(c,q[0])<best[i]){best[i]=Math.max(c,q[0]);wit[i]=[n,q[1]]}});}
return {best,wit:wit.map(([x,y])=>[...Array.from({length:6},(_,i)=>x>>2*i&3),...Array.from({length:7},(_,i)=>y>>2*i&3)]),cost:B.map(r=>r.slice(0,2).map(x=>x[0]))};})());
```

## Archive connections
- [Naturals as adjacent or equal pairs](https://github.com/eliottcassidy2000/math/blob/346eabc8b1df2d53f2e0ecb2dfc89613cc431126/05-knowledge/results/natural_numbers_s116i.out): within each common residue class the upper and lower readings form a pair with an odd normalized gap, not a duplication. That discrete distinction survives the pooled moments.
- [Fibonacci/Berggren moving owner](https://github.com/eliottcassidy2000/math/blob/819ffd9f3021d09d11d8ba4b5d434245aed12494/01-canon/theorems/THM-3339-fibonacci-three-ray-berggren-transplant-and-moving-owner-obstruction.md): six products can retain a matching order without identifying a common owner. Here pooled equality similarly need not extend to each local block; the explicit profile vector shows how.
- [Paley-seven path and tiling counts](https://github.com/eliottcassidy2000/math/blob/7a58866fadb077b928a06bc95aaf8625ebe3953e/05-knowledge/results/verify_meta_s193.out): the total 189 compresses to nine orbit tilings because the action is free on ordered Hamilton paths. Here the tempting analogous compression by block averaging is not faithful: local quartic equality costs 2320 more in maximum half-gap than the aggregate checks used above.
