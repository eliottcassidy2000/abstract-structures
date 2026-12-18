# No 56-gap depth-six affine tape below 4×10^18

There are **at most 55 consecutive gaps** in the marked depth-six affine two-height family when its entire run is within 4×10^18. This improves the [60-gap exclusion](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-affine-cap1476-no-60-gaps-through-4e18.md) and uses the exact [previous affine replay](https://github.com/eliottcassidy2000/abstract-structures/blob/680b0420fc08ef1834f032ef431a496f2789d10e/abstract-concepts/gilbreath-affine-cap1476-no-69-gaps-through-4e18.md). The family has `g_j = u + (v−u)b_(j mod 8) + a floor(j/8)`, with positive even initial heights u<v, nonzero even drift a of either sign, and parity-one mask on both parity quartets. No claim is made that 55 is attained.

Use the [published exact prime-gap cap 1476](https://sweet.ua.pt/tos/bib/4.12.html). At starts A>241 the local wheels at 3 and 5 force 30|a (maximal normalized nonzero-drift prefixes of 9 and 23 gaps, as in the previous replay). Both heights occur in every one of the seven complete blocks, so 6|a|+4≤1476. Enumerate all 64 masks, both signs, all such drift magnitudes, and the two even heights satisfying the cap. The first three odd wheels leave 4,483 shapes per sign; the remaining local wheels up to 57 leave 146 shapes. No larger prime could exhaust 57 offset residues.

The exact bounded-height CRT sieve takes **2,618,480,736 pairs of shape and start** through prime 47 (not 2.6 billion distinct starts), and leaves **19** pairs in **17** shapes through prime 241. These are all listed below with a direct compositeness witness: the indicated prime divides A+offset and is strictly smaller. No probable-prime test is required.

| drift | u | v | mask | start A | offset | divisor |
|---:|---:|---:|---:|---:|---:|---:|
| 30 | 84 | 816 | 23 | 1967914782327071911 | 7212 | 331 |
| 30 | 432 | 1038 | 23 | 2590623017207764963 | 24960 | 251 |
| 30 | 12 | 918 | 232 | 1304162924212201637 | 29982 | 269 |
| 30 | 42 | 948 | 232 | 3596352096368935357 | 30504 | 269 |
| 30 | 72 | 978 | 232 | 1626310235731792867 | 144 | 277 |
| 60 | 492 | 918 | 232 | 1432216861342603517 | 22146 | 307 |
| 60 | 528 | 912 | 232 | 664822771968829823 | 24828 | 311 |
| 60 | 678 | 1062 | 232 | 2240859538478580653 | 15996 | 317 |
| 90 | 408 | 522 | 232 | 299647464465540253 | 39036 | 269 |
| -30 | 192 | 1098 | 23 | 228816000596872903 | 15768 | 293 |
| -30 | 252 | 1158 | 23 | 1916838224659782763 | 30138 | 269 |
| -30 | 252 | 1158 | 23 | 2549654780851036043 | 32196 | 263 |
| -30 | 252 | 1158 | 23 | 461839030370762383 | 34368 | 257 |
| -30 | 834 | 1026 | 23 | 338848695629676461 | 21600 | 271 |
| -30 | 306 | 324 | 232 | 2074416504006224801 | 12168 | 251 |
| -60 | 852 | 1278 | 23 | 84953633580670163 | 23388 | 313 |
| -90 | 1308 | 1362 | 232 | 1384232184447536653 | 28698 | 263 |
| -120 | 756 | 1374 | 232 | 1524633752853787111 | 36720 | 251 |
| -120 | 834 | 906 | 232 | 775385343988790369 | 24774 | 263 |

Small starts use consecutivity. Direct sieve through 1,000: from any starting prime at most 241, the first 56 consecutive gaps span at most 358, attained from 199 to 557. The first seven affine blocks already span at least `8(2+4+…+14)=448`, even allowing even drift magnitude 2. Hence no small starts can give these runs either. This finite result does not cover nonaffine runs or the Gilbreath leading wall.

## Standalone replay

All Number operations on CRT residues stop at the safe primorial through 41; the change to the lift coordinate and the exact cap use the same proof as the preceding replay. The heavier run visits the 2.6 billion candidates noted above and can take several minutes. The finalists are tested by explicit trial division.

```js
const census=(N)=>{const H=1476, pp=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79],masks=[];for(let b=0;b<256;b++){let A=0,B=0;for(let j=0;j<8;j++)if(b>>j&1)j%2?B^=1:A^=1;if(A&&B)masks.push(b);}const mod=(x,p)=>(x%p+p)%p;
function lookup(p){const z=new Uint8Array(masks.length*p**3);for(let a=0;a<masks.length;a++){const b=masks[a];for(let d=0;d<p;d++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){let R=1,s=0;for(let j=0;j<N;j++){s=(s+((b>>(j%8)&1)?v:u)+d*(j>>3))%p;R|=1<<s;if(R===(1<<p)-1)break;}if(R!==(1<<p)-1)z[((a*p+d)*p+u)*p+v]=1;}}return z;}const zs=[3,5,7].map(lookup);let pre=[0,0],words=[];for(let sign of [1,-1])for(let d=30;d*((N>>3)-1)+4<=H;d+=30){for(let k=0;k<masks.length;k++){const mask=masks[k],jmax=[(N>>3)-1,(N>>3)-1];for(let j=8*(N>>3);j<N;j++)jmax[mask>>(j%8)&1]=j>>3;const drift=sign*d,z0=drift*jmax[0],z1=drift*jmax[1],ad=mod(drift,7);for(let u=2-Math.min(0,z0);u<=H-Math.max(0,z0);u+=2)for(let v=Math.max(u+2,2-Math.min(0,z1));v<=H-Math.max(0,z1);v+=2){if(!zs[0][k*27+(u%3)*3+v%3]||!zs[1][k*125+(u%5)*5+v%5]||!zs[2][k*343+ad*49+(u%7)*7+v%7])continue;pre[sign===1?0:1]++;const S=[0];for(let j=0;j<N;j++)S.push(S[j]+((mask>>(j%8)&1)?v:u)+drift*(j>>3));let ok=true;for(const p of pp.slice(4)){if(p>N+1)break;const allowed=new Uint8Array(p);let n=0;for(const x of S)if(!allowed[x%p]){allowed[x%p]=1;n++;}if(n===p){ok=false;break;}}if(ok)words.push({u,v,mask,d:drift,span:S.at(-1),S});}}}return {pre,words};};
const lift=(words)=>{const X=4000000000000000000n,P=[];for(let p=2;p<=241;p++)if(P.every(q=>q*q>p||p%q))P.push(p);
const mod=(n,p)=>(n%p+p)%p, out=[];for(const {S,span,...word} of words){const allowed=P.map(p=>{const b=new Uint8Array(p).fill(1);for(const x of S)b[mod(-x,p)]=0;return b});const al=allowed.map(b=>Array.from(b.keys()).filter(x=>b[x]));let M=1,R=[0];for(let i=0;i<13;i++){const p=P[i];let iv=1;while(M%p*iv%p!==1)iv++;const R2=[];for(const x of R)for(const a of al[i])R2.push(x+M*mod((a-x%p)*iv,p));R=R2;M*=p;if(!Number.isSafeInteger(M))throw Error("loss");}
const bm=BigInt(M),Hi=X-BigInt(span),Q=Number(Hi/bm),rem=Number(Hi%bm),mr=P.map(p=>M%p),counts=Array(P.length).fill(0),samples=[],classes=R.length*al[13].length*al[14].length;
let i43=1,i47=1,i=1;while(mr[13]*i43%43!==1)i43++;while(mr[14]*i47%47!==1)i47++;while(43*i%47!==1)i++;
for(const x of R){const mx=Q-(x>rem),x43=x%43,x47=x%47;
for(const a of al[13]){const t43=mod((a-x43)*i43,43);for(const b of al[14]){const t47=mod((b-x47)*i47,47),t0=t43+43*mod((t47-t43)*i,47);
for(let t=t0;t<=mx;t+=2021){if(t===0&&x<=241)continue;counts[14]++;let j=15;for(;j<P.length&&allowed[j][(x%P[j]+mr[j]*t)%P[j]];j++){counts[j]++;if(j===P.length-1)(samples[j]??=[]).push((BigInt(x)+bm*BigInt(t)).toString());}}}}}
const dead=counts.findIndex((x,j)=>j>=14&&!x), lastSample=samples[dead===-1?P.length-1:dead-1];out.push({word,span,classes,dead:dead===-1?null:P[dead],lastSample,endcount:counts.at(-1),counts:counts.slice(14,dead===-1?P.length:dead+1)});}
return out;};

const {pre,words}=census(56), r=lift(words);
if(String(pre)!=="4483,4483"||words.length!==146||
  r.reduce((a,x)=>a+x.counts[0],0)!==2618480736||
  r.reduce((a,x)=>a+x.endcount,0)!==19)throw Error("count");
let witnesses=0;
for(let i=0;i<r.length;i++)for(const a of r[i].endcount?r[i].lastSample:[]){
  let factor=false;for(let p=243;p<=331&&!factor;p++)
   for(const d of words[i].S)if((BigInt(a)+BigInt(d))%BigInt(p)===0n){
    factor=true;console.log({shape:r[i].word,a,d,p});break;
   }
  if(!factor)throw Error("missing factor");witnesses++;
}
if(witnesses!==19)throw Error("missing final pair");
```
