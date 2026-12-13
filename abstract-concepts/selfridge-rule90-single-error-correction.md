# One erroneous bit in the promised Selfridge readout

Start from [the fixed-coordinate theorem](https://github.com/eliottcassidy2000/math/commit/af915487667c7723e9bf245b3c808848d69811df) and [the adaptive decoder](https://github.com/eliottcassidy2000/math/commit/665cc1629b24985edf2d4b06e858978416b6f72d). The domain is the 144 valid XOR words, not arbitrary masks or arithmetic seeds. The round t is known. Error correction concerns one flipped bit, not ambiguity of an undated observation.

The exact minimum Hamming distances at t=0..15 are
```
2,4,4,8,4,8,6,4,4,8,6,8,6,8,2,4.
```
For t≥2 this repeats every fourteen rounds, since R^16=T^18R² on the ring: the stable evolution repeats up to a spatial permutation. Thus **one wrong snapshot bit is correctable without a sidecar except at t=0 and t≡0 mod 14**. At the bad times the distance-two pairs form the same perfect matching on original covers. A single nonlinear sidecar bit, opposite on the endpoints of each matched pair, is necessary and sufficient; any one of the combined snapshot-plus-sidecar bits may flip. A linear sidecar needs two bits: all three pairs inside each position triple {i,i+12,i+24} occur as full two-bit differences. A single parity bit cannot separate all three position labels; assigning distinct two-bit labels to the three bands does. The same two parity masks work across rounds.

If we start from **the standard 24 raw positions 0 through 23** and append linear binary checks, exactly three checks are needed for one-error correction. For a given triple the two retained positions each differ from the omitted one by a word pair at punctured distance one. With just two check bits both differences would have to flip both checks, so the difference of the two retained positions would flip neither despite its punctured distance two. Three checks suffice: use the parity of the first band, the parity of the second band, and their XOR. This is verified for all pairs below. It proves the optimum for raw-two-per-triple plus linear checks (the lower bound holds for any two-per-triple choice; the upper bound uses this particular choice). No optimality is asserted for arbitrary joint encoders.

```js
const M=[2,4,3,12,18,36,9], F=(1n<<36n)-1n;
const R=M.map(m=>Array.from({length:m},(_,r)=>{
 let x=0n;for(let i=r;i<36;i+=m)x|=1n<<BigInt(i);return x;
}));
const W0=[];function gen(i,o,x){
 if(i===R.length){if(o===F)W0.push(x);return;}
 for(const v of R[i])gen(i+1,o|v,x^v);
}
gen(0,0n,0n,0n);
const pop=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
const step=x=>((x<<1n)&F)^(x>>35n)^(x>>1n)^((x&1n)<<35n);
const B=(1n<<12n)-1n,L=[B,B<<12n,B<<24n], req=new Set;
for(let i=0;i<12;i++)for(let j=0;j<3;j++)for(let k=j+1;k<3;k++)
 req.add((1n<<BigInt(i+12*j))|(1n<<BigInt(i+12*k)));
let W=W0, mins=[],E0;
for(let t=0;t<=15;t++){
 let m=36,E=[],D=new Set,deg=Array(144).fill(0);
 for(let i=0;i<144;i++)for(let j=i+1;j<144;j++){
   const d=W[i]^W[j], k=pop(d);
   m=Math.min(m,k);
   if(k===2){E.push(i+":"+j);D.add(d);deg[i]++;deg[j]++;}
   if(t===0){
      const a=pop(d&L[0])&1,b=pop(d&L[1])&1;
      if(pop(d&(L[0]|L[1]))+a+b+(a^b)<3)throw Error("punctured code");
   }
 }
 if(t===0)E0=E.join();
 if(t===0||t===14){
   if(E.join()!==E0||deg.some(x=>x!==1)||D.size!==req.size||
      [...D].some(x=>!req.has(x)))throw Error("bad-time graph");
 }
 mins.push(m); W=W.map(step);
}
if(W0.length!==144||mins.join()!=="2,4,4,8,4,8,6,4,4,8,6,8,6,8,2,4")
 throw Error("distance ledger");
```
