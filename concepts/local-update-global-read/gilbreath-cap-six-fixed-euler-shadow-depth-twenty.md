# Cap six with one fixed Euler shadow still cools by depth 20

Take the ordered half-gap parity word of [Littlewood's first depth-20 cap-five template](https://github.com/eliottcassidy2000/math/blob/d008968373ce81a4d590fafae3d7205c0af7b893/research/littlewood-gilbreath-cap-five-prime-euler-sharp-cooling-wheel.md); it is also the parity word of both [Weil's matched cap-six synthetic lifts](https://github.com/eliottcassidy2000/math/blob/a5c9ddebc382da7432b8657965bdaac9d902108d/research/weil-gilbreath-cap-six-fixed-span-wheel-admissible-euler-pair.md). Keep this parity word, allow all half-gaps 1–6, and require all 40 positions to avoid the primes through 19. There are exactly 1536 start-residue/word pairs on the wheel 9699690. Their cooling-depth histogram is:

```
7:12  8:284  9:190  10:570  11:96  12:72  19:104  20:208
```

Every word ends at 0. The shared parity shadow determines even apex parity by iterated XOR, and cooling bounds the eventual apex by one. For actual consecutive odd primes, the seven possible exceptional starts at or below 19 contain a full gap of 14 among the first 39 gaps (see Littlewood), so no exception to the conclusion.

At depth 20, 194 pairs pass the remaining admissibility tests at 23,29,31,37; 190 of these use a half-gap of exactly 6. The smallest wheel start seen in DFS order for the latter has these offsets:
```
0,2,8,14,24,30,32,42,50,54,60,68,74,80,84,92,98,102,110,120,128,138,140,150,152,162,170,180,182,192,200,212,224,234,242,252,260,270,278,284
```
This is an unconditional bound for one named shadow and conditional sharpness at cap exactly six (apply CRT to guard each unmarked offset, then prime tuples); there is no claimed actual occurrence. It does not address other full Euler shadows. In Weil's displayed hot lift, the offset set already exhausts residues mod 5, so changing the start alone can never fix it; the DFS tests arbitrary changes of magnitudes within cap and parity.

## Replay (fix the shadow, not the span or histogram)

```js
const B=[3,3,3,3,3,3,3,6,6,3,6,3,3,6,6,3,6,6,3,6,3,3,3,3,3,6,3,3,3,6,6,6,3,6,3,6,3,6,3],W=9699690;
const V=new Uint8Array(W+469);
for(let q=1;q<V.length;q+=2)
  if([3,5,7,11,13,17,19].every(p=>q%p)) V[q]=1;
const G=new Int8Array(39),H=new Int8Array(39),A=new Int32Array(40);
let counts={},nAd20=0,nExact6=0,first=null;
function go(i,x){
  A[i]=x;
  if(i===39){
    H.set(G);let j=0;
    while(j<38&&H.subarray(0,39-j).some(v=>v>1)){
      for(let k=0;k<38-j;k++) H[k]=Math.abs(H[k]-H[k+1]);
      j++;
    }
    counts[j]=(counts[j]??0)+1;
    if(j===20&&[23,29,31,37].every(p=>new Set(Array.from(A,x=>x%p)).size<p)){
      nAd20++;
      if(G.includes(6)){nExact6++;if(!first)first=[...A];}
    }
    return;
  }
  for(let v=B[i]%2?1:2;v<=6;v+=2)
    if(V[x+2*v]){G[i]=v;go(i+1,x+2*v);}
}
for(let x=1;x<W;x+=2)if(V[x])go(0,x);
console.log({counts,nAd20,nExact6,first});
```
