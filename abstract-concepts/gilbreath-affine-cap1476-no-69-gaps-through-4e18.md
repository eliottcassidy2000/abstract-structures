# No 63-gap depth-six affine tape below 4×10^18

This sharpens the [72-gap exclusion](https://github.com/eliottcassidy2000/math/blob/29ceb9d1bf52ddc52b48a8de0d34fe532f6f4f47/research/littlewood-gilbreath-affine-cap1476-no-72-gaps-through-4e18.md) for the depth-six affine family, using the [partial-block window](https://github.com/eliottcassidy2000/abstract-structures/blob/8cf486feb5c2caf321d1d5228495921e0c3ef5ad/abstract-concepts/gilbreath-affine-cap1476-no-76-gaps-through-4e18.md). There are **at most 62 actual consecutive gaps** in this family when the entire run lies below 4×10^18. No claim of attainment or of a Gilbreath leading-wall proof.

We consider even gaps g_j=u+(v−u)b_(j mod 8)+a floor(j/8), with 0<u<v even, a nonzero even of either sign, and XOR one on each parity quartet of the eight-bit mask b. The [published exhaustive prime-gap cap](https://sweet.ua.pt/tos/bib/4.12.html) is 1476. For starts above 241, primes 3 and 5 force 30|a: if a is nonzero modulo either prime, normalize it to 1 by scaling the residues. Running the two residue loops over u,v and the 64 masks gives maximal locally admissible prefixes of 9 and 23 gaps respectively, independently rechecked. Both heights occur in the first seven full blocks, so 6|a|≤1472 is necessary. In the partial ninth block compute the last block j_b in which each of the two heights occurs. For each h=u,v enforce
```
2 ≤ h + min(0,a j_b),       h + max(0,a j_b) ≤ 1476.
```
Thus unused entries of a partial block do not impose a false bound. For each resulting shape the offsets must omit a residue modulo every prime ≤64; beyond 64 no modulus can cover 64 offsets. The screen at 3,5,7 leaves 3227 shapes each way, and the full local check leaves 67 shapes. Using cumulative offsets S including zero, lift exactly the legal residue classes `A+S not 0 mod p` through p=47 and test all further primes through 241. All lifts with 241<A≤4×10^18−max(S) are included.

| a | u | v | mask | classes through 47 | first empty at |
|---:|---:|---:|---:|---:|---:|
| 30 | 24 | 756 | 23 | 264600 | 139 |
| 30 | 54 | 786 | 23 | 172800 | 139 |
| 30 | 84 | 816 | 23 | 725760 | 157 |
| 30 | 126 | 144 | 23 | 58320 | 127 |
| 30 | 12 | 918 | 232 | 7207200 | 199 |
| 30 | 42 | 948 | 232 | 6289920 | 197 |
| 30 | 72 | 978 | 232 | 4374000 | 197 |
| 30 | 78 | 522 | 232 | 288000 | 149 |
| 30 | 108 | 552 | 232 | 193536 | 131 |
| 30 | 132 | 1248 | 232 | 72576 | 127 |
| 30 | 252 | 1158 | 232 | 599040 | 139 |
| 30 | 282 | 1188 | 232 | 340200 | 149 |
| 30 | 408 | 852 | 232 | 175560 | 113 |
| 30 | 438 | 882 | 232 | 54000 | 137 |
| 30 | 624 | 816 | 232 | 295680 | 193 |
| 30 | 924 | 1116 | 232 | 58320 | 127 |
| 30 | 954 | 1146 | 232 | 62208 | 157 |
| 30 | 1014 | 1206 | 232 | 65520 | 131 |
| 60 | 252 | 288 | 23 | 58320 | 109 |
| 60 | 18 | 402 | 232 | 236544 | 137 |
| 60 | 78 | 462 | 232 | 230400 | 157 |
| 60 | 156 | 1044 | 232 | 288000 | 139 |
| 60 | 492 | 918 | 232 | 419904 | 167 |
| 60 | 552 | 978 | 232 | 120960 | 137 |
| 90 | 162 | 678 | 23 | 691200 | 191 |
| 90 | 378 | 432 | 23 | 58320 | 137 |
| 90 | 768 | 822 | 23 | 217800 | 173 |
| 90 | 222 | 798 | 232 | 98560 | 139 |
| 90 | 246 | 654 | 232 | 15552 | 107 |
| 120 | 114 | 186 | 23 | 742500 | 157 |
| 120 | 504 | 576 | 23 | 58320 | 107 |
| 150 | 90 | 180 | 23 | 2488320 | 167 |
| 150 | 24 | 396 | 232 | 285120 | 137 |
| 180 | 6 | 114 | 23 | 552960 | 181 |
| -30 | 222 | 1128 | 23 | 8467200 | 191 |
| -30 | 252 | 1158 | 23 | 6289920 | 181 |
| -30 | 258 | 702 | 23 | 645120 | 149 |
| -30 | 282 | 1188 | 23 | 5529600 | 179 |
| -30 | 288 | 732 | 23 | 147000 | 149 |
| -30 | 312 | 1428 | 23 | 82320 | 179 |
| -30 | 318 | 762 | 23 | 225792 | 173 |
| -30 | 432 | 1338 | 23 | 235200 | 157 |
| -30 | 462 | 1368 | 23 | 599040 | 163 |
| -30 | 492 | 1398 | 23 | 466560 | 163 |
| -30 | 618 | 1062 | 23 | 180576 | 137 |
| -30 | 648 | 1092 | 23 | 73920 | 131 |
| -30 | 834 | 1026 | 23 | 268800 | 137 |
| -30 | 1008 | 1452 | 23 | 116640 | 139 |
| -30 | 1134 | 1326 | 23 | 38880 | 127 |
| -30 | 1194 | 1386 | 23 | 63360 | 131 |
| -30 | 1224 | 1416 | 23 | 88704 | 131 |
| -30 | 234 | 966 | 232 | 302400 | 163 |
| -30 | 264 | 996 | 232 | 380160 | 139 |
| -30 | 306 | 324 | 232 | 272160 | 139 |
| -60 | 438 | 822 | 23 | 215040 | 151 |
| -60 | 498 | 882 | 23 | 179200 | 149 |
| -60 | 516 | 1404 | 23 | 645120 | 179 |
| -60 | 576 | 1464 | 23 | 147000 | 139 |
| -60 | 852 | 1278 | 23 | 1049760 | 179 |
| -60 | 912 | 1338 | 23 | 192456 | 157 |
| -60 | 972 | 1398 | 23 | 61236 | 131 |
| -60 | 612 | 648 | 232 | 272160 | 113 |
| -90 | 852 | 1428 | 23 | 140800 | 151 |
| -90 | 792 | 1308 | 232 | 691200 | 149 |
| -90 | 918 | 972 | 232 | 272160 | 157 |
| -90 | 1308 | 1362 | 232 | 725760 | 263 (direct divisor) |
| -120 | 1224 | 1296 | 232 | 272160 | 137 |

The unique survivor through 241 is the shape (a,u,v,mask)=(-90,1308,1362,232), at A=1,384,232,184,447,536,653. At offset 28,698 its prescribed endpoint equals 263·5,263,240,245,047,777, so it is composite. All other 66 shapes already died by prime 241. Small starts separately use actual consecutivity: a direct sieve to 1000 shows the first 63 gaps from any starting prime at most 241 span at most 400, whereas the first seven affine blocks alone span at least 448 even allowing drift magnitude 2.

For comparison, the [66-gap exclusion](https://github.com/eliottcassidy2000/math/blob/9580fb33b64394c1b36fc82692a2ee3d1e176337/research/gilbreath-affine-cap1476-no-66-gaps-through-4e18.md) gave a ceiling of 65 in this range. The [direct scan through one billion](https://github.com/eliottcassidy2000/math/blob/cd141b90b9aa691f86653db054c94e2e68c35b70/research/hardy-gilbreath-actual-affine-record-1e9-and-reversal-seam.md) verifies 11 actual runs attaining nine gaps at that smaller bound; no larger attainment is claimed here.

## Exact replay

The computation avoids ever representing a CRT residue modulo the primorial through 43 as a JavaScript Number. Through 41 the modulus is 304,250,263,527,210, in the safe integer range. Write A=x+Mt for such a residue x. The two next wheels determine t modulo 43 and 47 and hence modulo 2021. All remaining modular tests operate on `(x%p + (M%p)*t)%p` with small products. The height bound is exact by dividing 4×10^18−max(S) by M in BigInt; the quotient/remainder together give the endpoint test on t. This keeps the finite lift distinct from the local wheel.

```js
const census=(N)=>{const H=1476, pp=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79],masks=[];for(let b=0;b<256;b++){let A=0,B=0;for(let j=0;j<8;j++)if(b>>j&1)j%2?B^=1:A^=1;if(A&&B)masks.push(b);}const mod=(x,p)=>(x%p+p)%p;
function lookup(p){const z=new Uint8Array(masks.length*p**3);for(let a=0;a<masks.length;a++){const b=masks[a];for(let d=0;d<p;d++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){let R=1,s=0;for(let j=0;j<N;j++){s=(s+((b>>(j%8)&1)?v:u)+d*(j>>3))%p;R|=1<<s;if(R===(1<<p)-1)break;}if(R!==(1<<p)-1)z[((a*p+d)*p+u)*p+v]=1;}}return z;}const zs=[3,5,7].map(lookup);let pre=[0,0],words=[];for(let sign of [1,-1])for(let d=30;d*((N>>3)-1)+4<=H;d+=30){for(let k=0;k<masks.length;k++){const mask=masks[k],jmax=[(N>>3)-1,(N>>3)-1];for(let j=8*(N>>3);j<N;j++)jmax[mask>>(j%8)&1]=j>>3;const drift=sign*d,z0=drift*jmax[0],z1=drift*jmax[1],ad=mod(drift,7);for(let u=2-Math.min(0,z0);u<=H-Math.max(0,z0);u+=2)for(let v=Math.max(u+2,2-Math.min(0,z1));v<=H-Math.max(0,z1);v+=2){if(!zs[0][k*27+(u%3)*3+v%3]||!zs[1][k*125+(u%5)*5+v%5]||!zs[2][k*343+ad*49+(u%7)*7+v%7])continue;pre[sign===1?0:1]++;const S=[0];for(let j=0;j<N;j++)S.push(S[j]+((mask>>(j%8)&1)?v:u)+drift*(j>>3));let ok=true;for(const p of pp.slice(4)){if(p>N+1)break;const allowed=new Uint8Array(p);let n=0;for(const x of S)if(!allowed[x%p]){allowed[x%p]=1;n++;}if(n===p){ok=false;break;}}if(ok)words.push({u,v,mask,d:drift,span:S.at(-1),S});}}}return {pre,words};};
const lift=(words)=>{const X=4000000000000000000n,P=[];for(let p=2;p<=241;p++)if(P.every(q=>q*q>p||p%q))P.push(p);
const mod=(n,p)=>(n%p+p)%p, out=[];for(const {S,span,...word} of words){const allowed=P.map(p=>{const b=new Uint8Array(p).fill(1);for(const x of S)b[mod(-x,p)]=0;return b});const al=allowed.map(b=>Array.from(b.keys()).filter(x=>b[x]));let M=1,R=[0];for(let i=0;i<13;i++){const p=P[i];let iv=1;while(M%p*iv%p!==1)iv++;const R2=[];for(const x of R)for(const a of al[i])R2.push(x+M*mod((a-x%p)*iv,p));R=R2;M*=p;if(!Number.isSafeInteger(M))throw Error("loss");}
const bm=BigInt(M),Hi=X-BigInt(span),Q=Number(Hi/bm),rem=Number(Hi%bm),mr=P.map(p=>M%p),counts=Array(P.length).fill(0),samples=[],classes=R.length*al[13].length*al[14].length;
let i43=1,i47=1,i=1;while(mr[13]*i43%43!==1)i43++;while(mr[14]*i47%47!==1)i47++;while(43*i%47!==1)i++;
for(const x of R){const mx=Q-(x>rem),x43=x%43,x47=x%47;
for(const a of al[13]){const t43=mod((a-x43)*i43,43);for(const b of al[14]){const t47=mod((b-x47)*i47,47),t0=t43+43*mod((t47-t43)*i,47);
for(let t=t0;t<=mx;t+=2021){if(t===0&&x<=241)continue;counts[14]++;let j=15;for(;j<P.length&&allowed[j][(x%P[j]+mr[j]*t)%P[j]];j++){counts[j]++;if(counts[j]===1)samples[j]=(BigInt(x)+bm*BigInt(t)).toString();}}}}}
const dead=counts.findIndex((x,j)=>j>=14&&!x), lastSample=samples[dead===-1?P.length-1:dead-1];out.push({word,span,classes,dead:dead===-1?null:P[dead],lastSample,endcount:counts.at(-1),counts:counts.slice(14,dead===-1?P.length:dead+1)});}
return out;};
const {pre,words}=census(63), result=lift(words);
const leftover=result.filter(x=>x.endcount);
if(String(pre)!=="3227,3227"||words.length!==67||leftover.length!==1||
   leftover[0].endcount!==1||leftover[0].lastSample!=="1384232184447536653")
  throw Error("unexpected result");
const shape=words.find(x=>x.d===-90&&x.u===1308&&x.v===1362&&x.mask===232);
if(!shape.S.includes(28698)||(1384232184447536653n+28698n)!==263n*5263240245047777n)
  throw Error("missing final divisor");
console.log(result);
```
