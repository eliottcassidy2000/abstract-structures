# In a hot interior, zero symbols can increase the required number of ones

The [linear all-interior bound](https://github.com/eliottcassidy2000/math/blob/99111036bb3eb9ca8cb48ef3e3997000d9e59cbb/research/gauss-gilbreath-linear-cooling-by-max-height-zero-history.md) is k(H−1). The [binary-interior formula](https://github.com/eliottcassidy2000/math/blob/786c4647a5d82e24739f5eb56671a76b3e54f3ab/research/cauchy-gilbreath-sharp-binary-interior-pulse-budget.md) is k + 2^popcount(k−1)(H−2). If the interior can start hot, some nondyadic strips take strictly more ones than that second formula permits. Further, repeating one at every time need not be the worst input: a zero can increase the number of ones needed, not just the elapsed time.

The state is listed boundary-nearest first. Each step sends (x₁,…,xₖ) to (|x₁−b|,|x₂−x₁|,…,|xₖ−xₖ₋₁|), using the previous state simultaneously. Once a whole strip is binary it stays binary.

| Width | Initial cap | Binary interior | Worst with all-one input | Worst with arbitrary zeros |
|---:|---:|---:|---:|---:|
| 6 | 5 | 18 | 18 | **19** |
| 7 | 5 | 19 | 19 | **20** |
| 7 | 7 | 27 | 27 | **28** |

For width 6 and cap 5, start at (5,0,0,0,5,5). Use two ones, one zero, then sixteen ones. The last state is (1,0,0,1,1,2), still hot after 18 ones. One zero is necessary and sufficient to beat the all-one bound. For width 7 and cap 5, append a 2 to that starting state and use one more final 1; the last state is (0,1,0,1,0,1,2), after 19 ones. At width 7 and cap 7, start from (7,0,7,0,7,0,0); the word 11101111111110111111111111111 leaves (0,1,0,1,0,1,2) after 27 ones. Two zeros are necessary and sufficient to keep a hot state through 27 ones in this case.

## Why the replay is exhaustive

The cap H is forward invariant. Start from all hot states, already closed under any zero step that stays hot. From the current layer take one step with boundary bit 1, reject binary outputs, and close under repeated bit 0, merging previously seen states in that layer. Hence the layer consists exactly of all states attainable and still hot after that many ones with arbitrary zeros. The first empty layer is the universal number of ones needed. Restricting to the all-one word instead gives the other exact column.

To minimize zeros, keep at each state and pulse count the least number of zeros used. A one-edge preserves that count and goes to the next layer. A zero-edge increases it by one within that layer; relax every such transition until no improvement remains. This finds every better realization because the future uses only the current whole state. The code uses positive zero-edge costs, so no within-layer cycle can generate indefinite improvements.

~~~js
function compile(k,H){const B=H+1,M=B**k;const X=new Uint32Array(M),Y=new Uint32Array(M),ok=new Uint8Array(M);for(let i=0;i<M;i++){let z=i,prev=0,p=1,x=0;for(let j=0;j<k;j++){const a=z%B;z=(z-a)/B;if(a>1)ok[i]=1;x+=p*Math.abs(a-prev);prev=a;p*=B;}X[i]=x;Y[i]=x+((i%B)===0?1:-1);}return [M,X,Y,ok];}
function exact(k,H){const [M,X,Y,ok]=compile(k,H);let present=ok.slice(),n=0,res=[];while(true){let C=new Uint8Array(M),size=0;for(let i=0;i<M;i++)if(present[i]){let s=Y[i];while(ok[s]&&!C[s]){C[s]=1;size++;s=X[s];}}res.push(size);n++;if(!size)return {k,H,n,res};present=C;}}

function minZeros(k,H,P){const [M,X,Y,ok]=compile(k,H),inf=65535;let a=new Uint16Array(M),history=[];for(let s=0;s<M;s++)if(!ok[s])a[s]=inf;for(let p=1;p<=P;p++){let b=new Uint16Array(M);b.fill(inf);let pr=new Int32Array(M);pr.fill(-1);let Q=[];for(let s=0;s<M;s++){const z=Y[s];if(ok[z]&&a[s]<b[z]){if(b[z]===inf)Q.push(z);b[z]=a[s];pr[z]=2*s+1;}}for(let i=0;i<Q.length;i++){const s=Q[i],z=X[s];if(ok[z]&&b[s]+1<b[z]){Q.push(z);b[z]=b[s]+1;pr[z]=s*2;}}a=b;history.push(pr);}let s=0;for(let i=1;i<M;i++)if(a[i]<a[s])s=i;if(a[s]===inf)return null;const dec=s=>Array.from({length:k},()=>{let a=s%(H+1);s=(s-a)/(H+1);return a});const remaining=dec(s),zeros=a[s];let out=[];for(let p=P;p;){let e=history[p-1][s];out.push(e&1);p-=e&1;s=e>>1;}let word=out.reverse().join('').replace(/0+$/,'');return {k,H,P,zeros,start:dec(s),remaining,word};}
function alwaysOne(k,H){const [M,X,Y,ok]=compile(k,H);let best=0;
 for(let s=0;s<M;s++){let t=s,n=0;while(ok[t]){t=Y[t];n++;}best=Math.max(best,n);}return best;}
for(const [k,h] of [[6,5],[7,5],[7,7]]) {
 const r=exact(k,h);console.log({k,h,always:alwaysOne(k,h),arbitrary:r.n,witness:minZeros(k,h,r.n-1)});
}
~~~

This is a controlled finite strip, not a claim that an actual prime column supplies any of these words. It also does not contradict the [dyadic sharpness construction](https://github.com/eliottcassidy2000/math/blob/dd05fa0373a117592c757ecd044b1fe1497e3305/research/riemann-gilbreath-linear-pulses-dyadic-sharp.md), where all ones already attain the full linear bound.
