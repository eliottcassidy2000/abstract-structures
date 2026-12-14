# Two exceptional gaps up to nine: 17 and 19 can both be dropped

In the [sparse hot-quota result](https://github.com/eliottcassidy2000/math/commit/5e701b0065ba15aa941be643e3864193dca92290), with at most two hot digits and maximum 8 or 9, the first binary depth is 38 and 23 is indispensable. The wheel containing all primes through 23 was sufficient. The smaller set **{3,5,7,11,13,23}** is sufficient for both maxima; 17 and 19 may be removed simultaneously. This does not assert necessity of the first five factors at these parameter values, or a global prime-gap bound.

At maximum nine, the final seven bank counts at depths 32 through 38 are 330,130,54,14,4,4,0. The four depth-37 words are the same four given by full admissibility, so the smaller set also preserves the final extremizer list. Maximum eight follows by inclusion and has the same four extremizers (their largest digit is 8). Verification uses two marked antidiagonals and each prime's offset occupancy; the previous bad-parent argument proves that the search cannot miss a bad child.

```js
"use strict";
function calc(ps,H,D=38){
 const F=ps.map(p=>(1n<<BigInt(p))-1n);
 let live=new Map(),layer=[];
 function seed(w){
  if(w.length<5){for(let g=0;g<=H;g++)seed(w+g);return;}
  let hot=[...w].filter(c=>+c>=4).length;if(hot>2)return;let a=Array.from(w,Number),l=[],r=[];while(a.length){l.push(a[0]);r.push(a.at(-1));a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));}
  if(l.at(-1)<2)return;
  let m=[],e=[];for(let j=0;j<ps.length;j++){let x=0,b=1n,p=ps[j];for(let g of w){x=(x+2*(+g+1))%p;b|=1n<<BigInt(x);}if(b===F[j])return;m.push(b);e.push(x);}
  live.set(w,{l,r,m,e,hot});
 }
 seed("");let last=[...live.keys()];layer.push([4,live.size]);
 for(let t=5;t<=D&&live.size;t++){
  const next=new Map(),seen=new Set();for(let [w,s] of live)for(let g=0;g<=H;g++)for(let left of [false,true]){
   const hot=s.hot+ +(g>=4);if(hot>2)continue;const key=left?g+w:w+g;if(seen.has(key))continue;seen.add(key);
   let m=[],e=[];for(let j=0;j<ps.length;j++){const p=ps[j],step=2*(g+1)%p,x=(s.e[j]+step)%p,o=s.m[j];
        const z=left?(((o<<BigInt(step))|(o>>BigInt(p-step)))&F[j])|1n:o|(1n<<BigInt(x));
        if(z===F[j])break;m.push(z);e.push(x);}
   if(m.length!==ps.length)continue;
   const q=[g];for(let v of left?s.l:s.r)q.push(Math.abs(q.at(-1)-v));const tip=q.at(-1);
   if(tip>1)next.set(key,{l:left?q:s.l.concat(tip),r:left?s.r.concat(tip):q,m,e,hot});
  }
  live=next;layer.push([t,live.size]);if(live.size)last=[...live.keys()];
 }
 return {layer,last};
}

const r=calc([3,5,7,11,13,23],9);
if(r.layer.slice(-7).map(x=>x[1]).join()!=="330,130,54,14,4,4,0")throw Error("census");
if(r.last.length!==4||r.last.some(w=>w.includes("9")))throw Error("extremizers");
for(const w of r.last){
 let os=[0];for(const g of w)os.push(os.at(-1)+2*(+g+1));
 for(const p of [2,3,5,7,11,13,17,19,23,29,31,37])if(new Set(os.map(x=>x%p)).size===p)throw Error("not fully admissible");
}
```
