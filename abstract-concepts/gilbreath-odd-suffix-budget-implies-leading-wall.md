# A parity suffix budget that implies the leading Gilbreath wall

The [reverse-complete driver criterion](https://github.com/eliottcassidy2000/math/blob/334a33db99667861fe35cf8c0c80e62a15134687/research/gilbreath-reverse-complete-driver-sharp-terminal-aperture.md) tests every possible append within an aperture using integer suffix mass. The [Shiu prefix budget](./gilbreath-shiu-prefix-mass-forces-named-right-reset.md) proves a first strict reflection but cannot by itself control the last one. Here replacing the *remaining* mass by its odd-cell count gives a stronger statement that really would imply the base conjecture, and a small moving cut where the numerical work is concentrated.

Let b_0,...,b_(m−1) be the half-gap right diagonal at an odd prime endpoint and let x be the half-gap to the next prime. Put P_j=number of odd b_i with i>j, and W=number of odd b_i overall. The two sufficient conditions are

    x ≤ W+1;   b_j ≤ P_j+1 for every j.

Indeed each odd driver contributes at least one unit, so the conditions imply x≤Σb_i+1 and b_j≤1+Σ_(i>j)b_i. Work backward from the allowed terminal interval [0,1]. The preimage under u↦|u−b_j| of [0,T+1] is [max(0,b_j−T−1),b_j+T+1]. Here the lower endpoint is zero at every step. Hence every h in [0,Σb_i+1] gives terminal half-height 0 or 1. The leftmost original gap is 1 (2 to 3) and the neighboring original height is twice that terminal half-height, so taking an absolute difference leaves exactly 1. No assumption about a good *earlier* prime-2 wall is used.

The criterion is strictly stronger: the driver list (3,2,1) is reverse-complete, but 3 exceeds the later odd count plus one; a genuine prime obstruction is not implied by an integer example. For a moving split keep only the last q drivers for individual comparisons. If their odd count is B, and the maximum of the earlier drivers is at most B+1, every earlier inequality is automatic. Thus it suffices to bound that early maximum, the parity mass at the deep tail, and the individual inequalities in the final q cells. The early maximum can always be safely replaced by the largest prime half-gap seen so far, but this replacement costs precision. An actual prime proof still needs uniform control of the moving tail and the actual next gap.

## Finite replay

All 17,981 consecutive odd-prime appends with both endpoints below 200,000 pass both stronger conditions, tested on the **entire** integer diagonal. The largest minimum tail length for the split using the actual earlier maximum is 92 (old endpoint 186551). Replacing that maximum by the global observed gap cap costs up to 127 when finite (old endpoint 181123). The split length 92 is not claimed to hold universally; the gap-cap split can be unavailable on a short diagonal even though all direct inequalities pass.

```js

const B=200000, isp=new Uint8Array(B+1),P=[];
for(let i=2;i<=B;i++)if(!isp[i]){if(i>=3)P.push(i);if(i*i<=B)for(let j=i*i;j<=B;j+=i)isp[j]=1;}
let x=new Uint16Array(P.length),y=new Uint16Array(P.length),mx=new Uint16Array(P.length),tailMax=0,R={count:0,maxQ:[0,0],maxGlobalQ:[0,0],exceptions:[],gapExceptions:[],maxOdd:[0,0],near:[]};
for(let i=1;i+1<P.length;i++){
 y[0]=(P[i]-P[i-1])/2;tailMax=Math.max(tailMax,y[0]);mx[0]=y[0];
 for(let k=1;k<i;k++){y[k]=Math.abs(y[k-1]-x[k-1]);mx[k]=Math.max(mx[k-1],y[k]);}
 let odd=0,q=-1,gq=-1,s=0,ex=false,g=(P[i+1]-P[i])/2;
 for(let k=i-1;k>=0;k--){
  if(!ex&&y[k]>odd+1){R.exceptions.push([P[i],k,y[k],odd]);ex=true;}
  odd+=y[k]&1;s++;
  if(q<0&&(k===0||mx[k-1]<=odd+1))q=s;
  if(gq<0&&tailMax<=odd+1)gq=s;
 }
 R.count++;
 if(g>odd+1)R.gapExceptions.push([P[i],g,odd]);
 if(odd>R.maxOdd[0])R.maxOdd=[odd,P[i]];
 if(q>R.maxQ[0])R.maxQ=[q,P[i]];
 if(gq>R.maxGlobalQ[0])R.maxGlobalQ=[gq,P[i]];
 if(q>=52)R.near.push([P[i],q,gq]);
 [x,y]=[y,x];
}
if(R.exceptions.length||R.gapExceptions.length||R.count!==17981||R.maxQ[0]!==92)throw Error(JSON.stringify(R));
console.log({...R,near:R.near.slice(0,12)});
```
