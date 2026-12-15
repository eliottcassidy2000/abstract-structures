# The ternary Petersen face code extends by one slot to a perfect Golay code

Use the [Petersen six-pentagon incidence](https://github.com/eliottcassidy2000/math/blob/347ac1e9ffbcff780c408925eda04d87334f29f6/research/petersen-pentagon-xor-platonic-dual.md) and [binary cycle-code identification](petersen-face-reports-are-the-k5-cycle-code.md). The same ten report slots over F₃ give a rank-five **shortened ternary Golay code**, with an explicit extension using one marked face block.

In the published order of the ten faces, let C={Bᵀx:x∈F₃⁶}. The common-offset kernel permits the unique representative x₆=0, so C has 243 words. Let v=(1,1,1,1,0,0,0,0,0,0) on the first four named faces. Form

    C⁺ = {(c+a v, a) : c∈C, a∈F₃} ⊂ F₃¹¹.

The minimum nonzero weight in C is five, and the minimum weight in v+C is four. The same holds for −v+C by negation. Thus C⁺ is a linear [11,6,5]₃ code. The 3⁶ radius-two balls are disjoint, and their joint size is 3⁶(1+22+220)=3¹¹. This proves perfect two-error correction and identifies it as a ternary Golay code (the code with these parameters is classically unique, which is not needed for the construction). Requiring the new coordinate to be zero and then erasing it recovers precisely C: this is shortening, not unconditionally puncturing the new slot. It does **not** repair the original six labels' common ternary offset; that quotient existed before the extension.

A complete certificate uses only the 243 ternary inputs below. It also supplies the weight enumeration {0:1,5:72,6:60,8:90,9:20} for C; and {0:1,5:132,6:132,8:330,9:110,11:24} for C⁺.

```js
const faces = ["356","245","126","134","146","234","125","135","236","456"];
let d=10, dc=10;
const short={}, extended={};
for (let j=0;j<243;j++) {
  let q=j; const x=Array.from({length:5},()=>{const s=q%3;q=Math.floor(q/3);return s;});
  const c=faces.map(f=>[...f].reduce((s,i)=>s+(x[+i-1]??0),0)%3);
  for(let a=0;a<3;a++){
    const wt=c.filter((b,i)=>(b+(i<4?a:0))%3!==0).length;
    const ww=wt+Number(a!==0); extended[ww]=(extended[ww]??0)+1;
    if(a===0){short[wt]=(short[wt]??0)+1;if(j)d=Math.min(d,wt);}
    if(a===1)dc=Math.min(dc,wt);
  }
}
if(d!==5||dc!==4)throw Error(JSON.stringify({d,dc}));
console.log({short,extended});
```

Thus the literal chart gives two quite different decoders: binary endpoint syndromes on K5 and ternary perfect decoding after a one-slot extension of the common-offset quotient. The perfect code is not obtained by simply reducing the binary syndrome matrix modulo three.

## Protecting all six original labels

Set the extra symbol a equal to the sixth label x₆ and transmit (Bᵀx+a v,a). The pair (Bᵀx,a) contains all six labels, because the first component loses exactly the common offset and the second supplies it. Thus the extended decoder corrects any two corrupted slots and then recovers all six labels, not just the offset quotient. It necessarily changes some old reports: preserving all ten old slots and appending the bare anchor gives distance one between messages differing only by a common offset. In any linear scheme with this anchor and only one extra slot, the offset-only direction must affect at least four old reports to reach distance five. The explicit vector v changes exactly four, so its support size is optimal.
