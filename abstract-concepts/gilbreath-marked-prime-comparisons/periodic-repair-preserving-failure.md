# A wheel repair that preserves the Gilbreath obstruction

The [unrestricted seam repair](https://github.com/eliottcassidy2000/math/commit/5cc14bc722cff30b5370abb4b09c12f0d94022ce) of half-gap motif (6,6,3) modulo 105 optimizes residue compatibility alone. Impose one extra mark: every allowed last half-gap z must be a multiple of 3. The entire absolute-difference array then stays in the scale-three sheet after the first fold, also if the half-gaps are normalized by subtracting one first.

| Largest permitted half-gap | Exact least indefinite edit frequency, from cap 6 |
|---|---|
| 6–26 | No indefinitely wheel-admissible tape in this marked class |
| 27–47 | 2/5 |
| 48 and above | 1/4 |

The first two thresholds, and the stronger fact that an optimizing tape has a genuinely nonbinary left edge at infinitely many depths, are certified as follows. Use the same 16 seam states and min-plus cycle replay as for the unrestricted repair, but keep only the edges with z divisible by 3. At cap 27 a minimum cycle starts at 11 in half-gap coordinates and repeats last half-gaps (3,3,9,27,3). At cap 48 another starts at 11 and repeats (3,3,48,3). The first periodic tape enters a 3-cycle at difference depth 11; the second enters a 12-cycle by depth 26. The marked left edge sees a 3 in each cycle. Above cap 48 the unrestricted maximum untouched run bound already gives edit fraction ≥1/4, so enlarging the alphabet cannot improve the last line. These are infinite compatible tapes on **this fixed wheel**, not tapes of consecutive primes or examples of an all-wheel obstruction at fixed period.

```js
const V=[];const unit=x=>x%3&&x%5&&x%7;for(let x=0;x<105;x++)if([0,6,12].every(y=>unit(x+y)))V.push(x);
function price(B){let E=V.flatMap((x,i)=>Array.from({length:Math.floor(B/3)},(_,k)=>3*(k+1)).flatMap(z=>{let j=V.indexOf((x+12+z)%105);return j<0?[]:[[i,j,+(z!==3)]];}));let best;
for(let a=0;a<V.length;a++){let d=V.map((_,i)=>i===a?0:Infinity);for(let k=1;k<=V.length;k++){let h=V.map(()=>Infinity);for(const [i,j,c] of E)h[j]=Math.min(h[j],d[i]+c);d=h;if(d[a]<Infinity&&(!best||d[a]*best[1]<best[0]*k))best=[d[a],k];}}
return best?.[0]/best?.[1];}
for(let b=6;b<=48;b++){const x=price(b);if(b<27?!Number.isNaN(x):x!==(b<48?2/5:1/4))throw Error([b,x]);}
for(const [z,pre,per,w] of [[[3,3,9,27,3],11,3,[3,0,3,3,0,3,3,0,3,3,0,3,3,0,3]],[[3,3,48,3],26,12,[0,0,0,3,3,3,3,0,3,3,3,3]]]){
 let x=11;for(const g of z.flatMap(z=>[6,6,z])){if(!unit(x))throw Error("wheel");x=(x+g)%105;}if(x!==11)throw Error("cycle");
 let row=z.flatMap(v=>[6,6,v]);const step=a=>a.map((x,i)=>Math.abs(x-a[(i+1)%a.length]));
 for(let i=0;i<pre;i++)row=step(row);if(String(row)!==String(w))throw Error("entry");
 let left=[];for(let i=0;i<per;i++){left.push(row[0]);row=step(row);}if(String(row)!==String(w)||!left.some(v=>v>=3))throw Error("trap");
}
```
