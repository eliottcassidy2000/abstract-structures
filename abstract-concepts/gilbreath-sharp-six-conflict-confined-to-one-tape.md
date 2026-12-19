# Six is the sharp conflict size when all holes lie in one original tape

Across arbitrary translations of five unchanged tapes chosen from the six original Gilbreath templates A,B,C,a,b,c, minimal forbidden sets **confined to one tape** have size at most six. Mixed placements can attain six. This is separate from [larger conflicts with holes spread across tapes](https://github.com/eliottcassidy2000/math/blob/c6add880432c6baf2b80c8e7fc68eff11fe2caf1/research/shannon-gilbreath-ten-hole-conflict-on-five-fixed-tapes.md).

Upper certificate: every singleton of a minimal conflict of size ≥2 must pass every prime with the marks. Thus inside its own tape it must pass primes ≤48 with just that tape's 47 marks. In the order A,B,C,a,b,c the remaining hole counts are 7,7,6,7,7,6. For each of the four seven-hole sets, the marks and those holes cover the 29-wheel, and at least one of those holes is already in a marked residue. Removing that hole still covers the wheel. Adding the other four blocks cannot repair that obstruction, so seven is never minimal. The argument actually bounds single-tape conflicts regardless of the number or types of other tapes, provided the given tape's marks are all kept.

Lower certificate: on mixed A,A,C,C,C, take holes **58,82,142,150,162,190** of the first A. Shift digits **0,81,13,25,26 modulo 103** make these six holes fill the six residues missing from the marks. The explicit spread is 34081365975413789158. Every proper subset is admissible at every prime; above 241 there are too few sites to fill a wheel. The statement concerns offset boards, not prime occurrence or bounds on the Gilbreath difference array.

```js
const X=[[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,82,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,8,18,24,30,38,44,50,60,68,72,78,84,92,102,108,110,114,122,128,134,138,140,144,152,162,170,180,182,192,194,198,204,212,222,224,234,242,248,254,260,270,278,282,284,290,294],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,214,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,210,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,4,10,12,16,24,34,40,46,52,60,70,72,82,90,96,100,102,112,114,124,132,142,150,154,156,160,166,172,180,184,186,192,202,210,216,222,226,234,244,250,256,264,270,276,286,294]];
const primes=Array.from({length:240},(_,i)=>i+2).filter(p=>{for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;});
function bad(Q,p){return new Set(Q.map(x=>x%BigInt(p))).size===p}
const sizes=[];
for(const T of X){
 const A=T.map(BigInt), holes=[];
 for(let h=1;h<T.at(-1);h++) if(!T.includes(h)&&primes.filter(p=>p<=48).every(p=>!bad([...A,BigInt(h)],p)))holes.push(BigInt(h));
 sizes.push(holes.length);
 if(holes.length===7){
   const chop=holes.findIndex(h=>A.some(x=>x%29n===h%29n));
   if(chop<0||!bad([...A,...holes.filter((_,i)=>i!==chop)],29))throw Error("upper");
 }
}
if(String(sizes)!=="7,7,6,7,7,6")throw Error("sizes");
const start=["0","18187553079007081770","26584943732366861968","29358489134680908328","34081365975413789158"].map(BigInt);
const types=[0,0,2,2,2];
const H=[58,82,142,150,162,190].map(BigInt);
const M=types.flatMap((t,i)=>X[t].map(x=>start[i]+BigInt(x)));
if(new Set([...M,...H]).size!==241||start.some((x,i)=>i&&x-start[i-1]<300n))throw Error("positions");
for(const p of primes){
 if(bad([...M,...H],p)!==(p===103))throw Error(p);
 if(H.some((_,i)=>bad([...M,...H.filter((_,j)=>i!==j)],p)))throw Error("proper "+p);
}
```
