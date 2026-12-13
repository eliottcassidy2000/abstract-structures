# An undated Selfridge snapshot needs exactly three checks for one-error recovery

**Inputs:** [known-round single-error code](selfridge-rule90-single-error-correction.md), [half-turn time ambiguity](https://github.com/eliottcassidy2000/math/commit/74e514ec96af4a7918af96750effed8abd9de229), and the [joint-time snapshot test](https://github.com/eliottcassidy2000/math/commit/42b364e1ed761e022e741f4609c48a8534210823). We assume a valid cover from the standard 144, and recover the cover **and** the recurrent phase mod 28, treating transient times 0 and 1 separately. One bit may flip anywhere, including among the check bits. No decoder can recover arbitrary absolute elapsed time.

Keep the full 36-cell snapshot and append three bits computed at the **original** cover word w. Let a be the parity on positions 0 through 17, let b be the parity over i≡6,…,11 mod 18, and let c be the parity over i≡12,…,17 mod 18. Append (a,a+b,a+c) over F₂. These three linear bits suffice and are minimal, even against nonlinear choices of checks.

**Why three are necessary.** Times t and t+14 in the stable regime use identical snapshots for w and its 18-shift. These are different valid covers. For one error, the checks alone must put them at distance at least three.

**Why they work.** All valid words have odd weight 23, so the 18-shift complements a. It fixes b,c. Alias partners therefore differ in all three checks. Distinct normalized times 0..15 have snapshot distance at least six (the replay below independently certifies at least three). At a fixed normalized time, a distinct-word pair is at distance at least four except for the known perfect matching at times 0 and 14. Such a distance-two pair has an original difference in two positions of one triple {i,i+12,i+24}. The three positions have distinct (b,c) check columns because their residues mod 18 occupy the three different length-six bands. Thus at least one of b,c differs, even if either candidate is replaced by its half-turn alias, since b,c are shift invariant. The full three check values cannot then coincide. This gives distance at least three for every pair of distinct (original cover,time phase) states, and nearest-neighbor decoding corrects one arbitrary error.

```js
const M=[2,4,3,12,18,36,9],F=(1n<<36n)-1n;
const bank=M.map(m=>Array.from({length:m},(_,r)=>{
 let z=0n;for(let i=r;i<36;i+=m)z|=1n<<BigInt(i);return z;
}));
const W=[];function gen(i,o,x){
 if(i===bank.length){if(o===F)W.push(x);return;}
 for(const v of bank[i])gen(i+1,o|v,x^v);
}
gen(0,0n,0n);
const shift=(x,k)=>((x<<BigInt(k))&F)|(x>>BigInt(36-k));
const step=x=>shift(x,1)^shift(x,35), pop=x=>{
 let k=0;for(;x;x&=x-1n)k++;return k;
};
const H=(1n<<18n)-1n, B=63n<<6n|63n<<24n, C=63n<<12n|63n<<30n;
function tag(w){
 const a=pop(w&H)&1,b=pop(w&B)&1,c=pop(w&C)&1;
 return a|((a^b)<<1)|((a^c)<<2);
}
let V=W, G=[];
for(let t=0;t<16;t++){G.push(V);V=V.map(step);}
if(W.length!==144||new Set(G.flat()).size!==2304)throw Error("count");
for(let i=0;i<W.length;i++){
 if((tag(W[i])^tag(shift(W[i],18)))!==7)throw Error("alias");
 for(let j=i+1;j<W.length;j++){
   for(let t=0;t<16;t++){
    const d=pop(G[t][i]^G[t][j]);
    if(d===2&&( (pop((W[i]^W[j])&B)&1)===0 && (pop((W[i]^W[j])&C)&1)===0 ))
      throw Error("close pair");
    if(d<2)throw Error("collision");
   }
 }
}
for(let t=0;t<16;t++)for(let u=0;u<t;u++)for(let x of G[t])for(let y of G[u]){
 let d=x^y, e=d&(d-1n); if(!e||!(e&(e-1n)))throw Error("cross-time distance");
}
```
