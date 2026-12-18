# The Collatz square-mark seam improves from 6891 to 6893

At the original prices, a real positive cycle must satisfy

    325 k + 494 h ≥ 6893 m.

Here k is the odd-step count, h the halving count, and m the square-mark count. This is a cycle-shape constraint, not a period exclusion. The result is a lower certificate; exact sharpness in the new relaxation is not claimed.

[The sharp 6891 certificate](https://github.com/eliottcassidy2000/math/blob/dd38cb7bce608bfd54d6e16b58af0104ab20ac95/research/cauchy-collatz-mod7-selective-fixed-price-sharp-6891.md) has a 13-mark relaxed walk whose only positive old slack is a wildcard reset. This is the same marked-versus-unmarked connector distinction as the [adjacent-band seam](./collatz-marked-band-minima-and-seam-compatibility.md). The state before Cauchy's wildcard is 2247, with exponent 4 and address 982 mod 1265. Its cheapest reset uses ten odd steps and fourteen halvings; after the initial 4, only one remaining exponent is 2. Labeling its nine possible positions gives these only possible terminal addresses:

    428,1202,453,797,183,617,63,537,853   (mod 1265).

The closed walk would need address 312 (base state 1577), which is absent. This is a seam obstruction, not an extra prime sieve.

## Refinement and verification

For known-source ordinary resets whose old source-to-reset-auxiliary slack is 0 or 1, take every word whose price is at most the lower allowance plus one. Compose its actual affine transport mod 1265 and mod 7: send to any of the eight low target exponents, but require the transported 1265-address; retain all 27 high phases with no 1265-address test. No valuation or target-square test is demanded at such a reset. Keep the unrestricted reset at allowance plus two, covering all other words by integrality. The 41-or-more odd-step words cannot be in the enumerated price window: even 41 units of the odd-step price alone exceed the maximum unnormalized allowance plus one over low sources. Unrefined cheap edges, resets at high source exponents, and deferred pairs remain as in Cauchy's graph.

Write s for the old reduced integer slack and w for the number of marks on an edge. The replay below verifies a height F of maximum 57 with F(v) ≥ F(u)+3w−13s on all 190,219 retained edges. Every discarded edge has s≥21 and w≤2, so its right hand side is negative and its target height is nonnegative. Sum around a marked cycle. The old slack sums to 25k+38h−530m, so the extra charge is 3/13 per mark. Testing 4/17 with the same bounded-height implementation did not pass; that is not a sharpness certificate.

## Replay

Use the base definitions through G and d in [the pinned 530 replay](https://github.com/eliottcassidy2000/math/blob/80636e93b264c30580ac500044fea1e78d0cec06/research/collatz-square-mark-mod7-breaks-the-530-face.md), then append this replacement lift:

```js

const V=7*G.N+2,A=V-2,B=V-1, J=Array.from({length:V},()=>[]), edge=[];
const pairs=new Set(["1442,1892","1892,1577","1577,1442"]),sq=new Set([0,1,2,4]); const add=(u,v,s,w)=>{if(s<0)throw Error([u,v,s,w]);if(s<=20){J[u].push([v,s,w]);edge.push([u,v,s,w]);}};
for(const [i,j,n,g,wrd] of G.E){const s=25*g+38*(n-g)-530+d[i]-d[j];if(s<0)throw Error("bad old potential");if(s>20)continue;
 if(s===0&&pairs.has(i+","+j)){for(let x=0;x<7;x++){let y=x;for(const e of wrd)y=(3*y+1)*[1,4,2][e%3]%7;if(sq.has((5*x+1)*4%7)&&sq.has((5*y+1)*4%7))add(7*i+x,7*j+y,s,1);}}
 else for(let x=0;x<7;x++)for(let y=0;y<7;y++)add(7*i+x,7*j+y,s,1);
}
for(let i=0;i<G.N;i++){const a=i<10120?2+2*Math.floor(i/1265):18+2*(i-10120);const g=Math.max(4,(24-a)/2),h=Math.max(24-g,a+g-1);const cap=25*g+38*h-530;
 for(let x=0;x<7;x++){add(7*i+x,A,d[i]+cap+(i<10120&&d[i]+cap<=1?2:0),1);if(i<1265)add(7*i+x,B,d[i]+318,2);add(A,7*i+x,-d[i],0);add(B,7*i+x,-d[i],0);}}



for(let i=0;i<10120;i++){
 const a=2+2*Math.floor(i/1265),g0=Math.max(4,(24-a)/2),h0=Math.max(24-g0,a+g0-1);
 const cap=25*g0+38*h0-530,s=d[i]+cap;
 if(s>1)continue;
 for(let g=4;g<=40;g++)for(let h=Math.max(24-g,a+g-1);25*g+38*h<=cap+531;h++){
 const cost=25*g+38*h-530;
 for(const w of comp(h-a,g-1)){
 let y=i%1265;
 for(const e of [a,...w]){y=(3*y+1)%1265;for(let q=0;q<e;q++)y=(y+(y&1)*1265)/2;}
 const dest=Array.from({length:8},(_,j)=>1265*j+y);
 // Even if the mod 1265 address of a high state is hidden, leave it free.
 for(let j=10120;j<G.N;j++)dest.push(j);
 for(const j of dest){
 const slack=d[i]-d[j]+cost;
 if(slack>20)continue;
 for(let x=0;x<7;x++){
 let z=x;for(const e of [a,...w])z=(3*z+1)*[1,4,2][e%3]%7;
 add(7*i+x,7*j+z,slack,1);
 }}
 }}
}
const out=[];
for(const [den,num] of [[13,3]]){
 const height=new Int32Array(V),queued=new Uint8Array(V).fill(1),todo=Array.from({length:V},(_,i)=>i);let fail=false;
 for(let k=0;k<todo.length&&!fail;k++){
 const u=todo[k];queued[u]=0;
 for(const [v,s,w] of J[u]){const t=height[u]+num*w-den*s;if(t<=height[v])continue;
 if(t>200){fail=true;break;} height[v]=t;if(!queued[v]){queued[v]=1;todo.push(v);}}
 }
 if(!fail){if(edge.some(([u,v,s,w])=>height[v]<height[u]+num*w-den*s))throw Error("unsettled");
 const max=height.reduce((a,b)=>Math.max(a,b));
 if(max+2*num>21*den)throw Error("truncation");
 out.push([den,num,max,edge.length]);}
 else {out.push([den,num,"over200"]);break;}
}
if(JSON.stringify(out)!=='[[13,3,57,190219]]')throw Error(JSON.stringify(out));
console.log(out);
```
