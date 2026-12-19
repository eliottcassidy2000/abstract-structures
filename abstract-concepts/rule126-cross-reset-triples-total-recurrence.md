# Rule 126 cross-reset triples obey the same recurrence as ordered panel triples

The [global four-term exclusion](https://github.com/eliottcassidy2000/math/blob/386e91ec541faba014b3564cd70c266033b764b7/research/fermat-rule126-global-fixed-column-four-progression-obstruction.md) shows that any crossing triple has its last two times in one block and its first in the preceding block. The [lag-specific count](https://github.com/eliottcassidy2000/math/blob/086dbc7bac32b09943665342e642a7c8f45ca3b3/research/rule126-cross-reset-triples-exact-lag-counts.md) separates the lag. Here sum over **all positive lags and all nonnegative columns**, retaining a separate copy for each column. With the final dyadic block of length (2^{k+1}), the total is exactly
```
C_0=1, C_1=3,
C_(k+2)=3 C_(k+1)+2 C_k.
```
Thus (1,3,11,39,139,495,1763,\ldots). This is exactly the [ordered within-panel triple count](https://github.com/eliottcassidy2000/math/blob/2c2b5f1d0106dbec9f017a72893c00bf8374bb94/research/cauchy-rule126-additive-energy-and-all-stride-triples.md) at panel width (2^k), *including* its equal-time triples and both endpoint orders. They are different sets: here every triple has positive lag and changes blocks. The proof establishes count equality, not a bijection.

## Geometry at the seam

Let (h=2^k). Only columns (x=h+s) with (0\le s<h) can contribute. Indeed the last two times must be in the block of length 2h, and the first is at least x and less than 2h. The middle backward offset must be at least h (otherwise its double is less than 2h and a crossing is impossible). Write the earlier backward offset in its own block as e, the middle offset as h+u, and the final offset as y. Then
```
s,u,e each have k bits;
e+s<h,   y=2u−e≥0.
```
The three Rule 126 live conditions are that e,h+u,y all belong to the Gray incidence support for x. The range e+s<h is exactly the earlier light-cone condition. The other ranges follow from the Gray conditions: the within-block offsets h+u,y are <2h and x<2h, so no further short-block cutoff is needed there. The resulting lag h+e−u is positive. Conversely these constraints give a unique crossing triple in its column.

## A finite certificate for every k

Read the k low bits from least to most significant. Retain the previous bit of x, the three previous offset bits (u,e,y), the carry for e+s, and the signed carry for 2u−e. The next y bit comes from the previous u bit minus current e plus that signed carry. When a previous offset bit is 1, the new pair of consecutive x bits has XOR equal to one XOR the newly computed offset bit, by the [Gray incidence law](https://github.com/eliottcassidy2000/abstract-structures/blob/603a717653fda3b7094240b412af54d52f682d7d/abstract-concepts/rule126-joint-live-columns-gray-incidence.md). At termination require no e+s carry and check the marked high bits of the offsets against x_k=1. A high y that would be negative is rejected. The top Gray check always holds because its next bits are zero.

There are 17 reachable states including the initial state. Let T count their transitions, f be the final-test vector, and i the initial state. The replay computes v=T²f−3Tf−2f and verifies ((T^jv)_i=0) for j=0,…,16. Cayley–Hamilton extends these 17 equalities to every j. This certifies the recurrence independently of fitting a finite sequence. It has dominant factor ((3+\sqrt{17})/2) per level, the same as the ordered panel triple count.

```js
function graph(){const E=[],S=[],I=new Map,idx=s=>{let key=s?.join(",")??"_";if(!I.has(key)){I.set(key,S.length);S.push(s);}return I.get(key);};idx(null);
for(let i=0;i<S.length;i++){const s=S[i],row=[];E.push(row);const [xp,up,ep,yp,C,D]=s??[0,0,0,0,0,0];for(let x=0;x<2;x++)for(let u=0;u<2;u++)for(let e=0;e<2;e++){const z=up-e+D,y=z&1,G=xp^x;if(s&&(up&&G!==(1^u)||ep&&G!==(1^e)||yp&&G!==(1^y)))continue;row.push(idx([x,u,e,y,(C+x+e)>>1,(z-y)/2]));}}
const f=S.map(s=>{if(!s)return 1;const [xp,up,ep,yp,C,D]=s,y=up+D,G=xp^1;return Number(!(C||y<0||up&&G!==0||ep&&G!==1||yp&&G!==(1^y)));});return {S,E,f};}
const {S,E,f}=graph();
const T=v=>E.map(row=>row.reduce((a,j)=>a+v[j],0n));
const u=f.map(BigInt),w=T(u),z=T(w);
if(S.length!==17||u[0]!==1n||w[0]!==3n)throw Error("base");
let v=z.map((x,i)=>x-3n*w[i]-2n*u[i]);
for(let k=0;k<S.length;k++){
 if(v[0]!==0n)throw Error("recurrence");v=T(v);
}
// Independent check from individual backward offset sets.
let a=1n,b=3n;
for(let k=0;k<=8;k++){
 const h=1<<k, ok=(x,d)=>d>=0&&d<=x&&!(d&((x-d)>>1));
 let count=0n;
 for(let s=0;s<h;s++)for(let u=0;u<=s;u++)if(ok(h+s,h+u))
  for(let e=0;e<h-s;e++)if(ok(h+s,e)&&ok(h+s,2*u-e))count++;
 if(count!==a)throw Error("direct");
 [a,b]=[b,3n*b+2n*a];
}
```

This counts the public deterministic Rule 126 control. It supplies neither a reset for Rule 30 nor a constraint on the prime-2 Gilbreath wall.
