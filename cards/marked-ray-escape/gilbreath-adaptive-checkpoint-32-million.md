# Adaptive checkpoint through 31,999,939

Use the [shallow exact checkpoint](https://github.com/eliottcassidy2000/math/blob/f792e8f189d433e947aa0d8c726a21d8faee0946/research/gilbreath_shallow_exact_checkpoint_and_true_parity_cooling_20261214.md) and the [running cap](gilbreath-running-cap-cooling-frontier.md). Start at prime 38,873 with wall height one and an exact old binary tail. Given its certified cutoff C, trace a new even half-gap only until its depth is at least C and its half-height is at most one. All later even folds are binary, so there is no new odd wall read. The next cutoff is one past the last hot height on the new trace (zero if none). This is the exact new binary cutoff: we individually know the preceding cells and all subsequent ones are binary.

Independent replay certified **1,969,719 consecutive successors** from 38,873 through **31,999,939**. The maximum stopping depth was **161**, first at prime **17,051,981**. Mean stopping depth was **19.9556** (sum 39,306,910); the depth-134 maximum through 7,999,993 agrees with the earlier experiment. These are logical depths of the certificates. The program below updates a shallow cache, so its operation count is not the reported sum of stopping depths.

```js
const lim=32000000,sieve=new Uint8Array(lim+1),p=[];
for(let j=2;j<=lim;j++)if(!sieve[j]){
 p.push(j);for(let q=j*j;q<=lim;q+=j)sieve[q]=1;
}
const start=p.indexOf(38873),M=256;
let d=[1];for(let k=2;k<=start;k++){
 const y=[p[k]-p[k-1]];
 for(const z of d)y.push(Math.abs(y.at(-1)-z));
 d=y;
}
if(d.pop()!==1)throw Error("startup");
let C=d.findLastIndex(z=>z>2)+1;
let a=Int32Array.from(d.slice(0,M+1),v=>v/2),b=new Int32Array(M+1);
let total=0,max=0,first=0,under8=0;
for(let k=start+1;k<p.length;k++){
 b[0]=(p[k]-p[k-1])/2;
 for(let j=0;j<M;j++)b[j+1]=Math.abs(b[j]-a[j]);
 let t=C;while(t<=M&&b[t]>1)t++;
 if(t>M||t>=k-2)throw Error("no shallow certificate");
 let hot=t-1;while(hot>=0&&b[hot]<=1)hot--;
 C=hot+1;total+=t;
 if(t>max){max=t;first=p[k];}
 if(p[k]<8000000)under8=max;
 [a,b]=[b,a];
}
if(p.at(-1)!==31999939||p.length-1-start!==1969719||max!==161||
 first!==17051981||under8!==134||total!==39306910)throw Error("census");
```

At every audited update, the known old binary tail and the shallow trace suffice without any deep parity spending. A fixed-depth theorem is still unavailable; this is not an asymptotic upper bound on the adaptive depth or a proof of Gilbreath.
