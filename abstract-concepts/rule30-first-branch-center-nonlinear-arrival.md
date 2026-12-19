# Rule 30's first left-clock branch: nonlinear arrival depends on the split

Take the two [recurrent left-wing lifts](https://github.com/eliottcassidy2000/abstract-structures/blob/b712239caf8b8202e04b77bf3726043025557323/abstract-concepts/rule30-quiet-prefix-left-clock-and-observable-split.md) that first disagree at inward column **J=53,208**, zero-based. Pair the same phase of the old 16-clock. Truncate both lifted rows past the observation window, then extend by zero. These are actual finite initial seeds. Here the observer is the **stationary spatial center**, and the read takes the difference of the nonlinear contributions only, after subtracting each seed's inherited linear term.

* Both full Rule 30 center columns first differ at time J, independent of phase. That first difference is inherited, for either split.
* For Rule 150 as the linear part, the first *nonlinear* center difference is J+1 in all sixteen phases.
* For Rule 90 as the linear part, two more cancellations occur: the first nonlinear difference is J+3 in twelve phases, J+4 in two, and J+6 in the last two.
* Both nonlinear differences are zero again at J+8 in every phase. This return follows from Frobenius, not convergence of the two forcing fields.

## Why the first arrivals differ

Write a left-clock cell as x_j(s), physical column i=j−s. All columns j<J agree. At branch j=J the old last column is identically zero and the new columns c and 1+c are nonconstant complementary temporal words. Hence column J+1 is identically one on both lifts: its recurrence is an OR with c or 1+c and it has to be periodic. Column J+2 is therefore 1+c(s−1), and is complementary across the lifts.

The adjacent product source S_j=x_j x_(j+1) in the Rule 150 split first differs at J, by a constant one. The run-end source V_j=x_j(1+x_(j+1)) in the Rule 90 split agrees at J and first differs at J+1, also by a constant one. The earlier site J−1 cannot differ for either source because its first factor is zero. At a stationary observation at time t, a forcing site of inward address j cannot arrive before t=j+1. At first possible arrival all eligible source-time coefficients on that ray are one; their number is j+1. So the first Rule 150 nonlinear arrival (J+1 odd) survives; the first possible Rule 90 nonlinear arrival (J+2 even) cancels. This explains the structural delay before any phase-specific calculation.

## Exact split comparison

For arrival at time t, the degree read in the directed kernel is r=t−1−j. At source tick s, n=t−1−s propagation steps contribute the coefficient of z^r in (1+z²)^n or (1+z+z²)^n, for Rule 90 or Rule 150 respectively. The cone limits s to `0≤s≤floor((t−1+j)/2)`, with j≤t−1. Below degree P for a power of two P, these kernels depend on n only modulo P. Choose P at least the two source periods and above r. Whole pairs of P-tick blocks cancel, so the read costs fewer than 2P ticks on each ray, even though the actual propagation can run for 53,000 steps.

At J+3 the Rule 90 nonlinear phase word is `1011110011110111`; first lags in phase order 0,…,15 are

    3 6 3 3 3 3 4 6 3 3 3 3 4 3 3 3.

The replay checks the forcing sum independently against the observed center difference minus the inherited term for both splits. At time J+8 the time is divisible by 16, and all relevant left-clock columns at that read have periods dividing 16. Since only the last eight addresses can differ from the initial rows below time t, the linear light-cone edge read is only the top address in the inherited term: all positive kernel degrees through 8 vanish by Frobenius. The full center read is the same address in the same clock phase. Hence the two nonlinear differences both vanish there even though the forcing columns have not synchronized.

These are witnesses with two specially selected seeds, not two phases of the original single-impulse center. In particular, a difference in branch visibility after changing linearization is not evidence of center aperiodicity.

## Replay

```js
const J=53208,D=16;
function word(a,b,c,p){
 const out=[];for(let t=0;t<p;t++){out.push(c);c=a[t%a.length]^(b[t%b.length]|c);}
 return [out,c];
}
function expand(c,j,branch){
 const b=c[j-1]??[0],a=c[j-2]??[0],p=b.length;
 if(b.some(Boolean))return word(a,b,word(a,b,0,p)[1],p)[0];
 if(word(a,b,0,p)[1])return word(a,b,0,2*p)[0];
 if(j!==J)throw Error("unplanned split "+j);
 return word(a,b,branch,p)[0];
}
const A=[[1]],B=[];
for(let j=1;j<J;j++)A.push(expand(A,j,0));
for(const u of A)B.push(u);
for(let j=J;j<=J+D+2;j++){A.push(expand(A,j,0));B.push(expand(B,j,1));}
const at=(c,j,t)=>c[j][t%c[j].length];
const delta=(j,p)=>at(A,j,p)^at(B,j,p);
function source(j,p,h){
 const m=c=>at(c,j,p)&(h^at(c,j+1,p));return m(A)^m(B);
}
function coeff(t,r,L){
 if(r<0)return 0;
 if(L===90)return (r&1)?0:(((r/2)&t)===r/2?1:0);
 let b=1n,limit=(1n<<BigInt(r+1))-1n;
 for(let k=0;t>>k;k++)if((t>>k)&1){
  const s=1n<<BigInt(k);b=(b^(b<<s)^(b<<(2n*s)))&limit;
 }
 return Number((b>>BigInt(r))&1n);
}
function calc(d,p,L){
 let inherit=0,forced=0,t=J+d,h=+(L===90),first=J+h;
 for(let j=J;j<=t;j++)inherit^=delta(j,p)&coeff(t,t-j,L);
 for(let j=first;j<=t-1;j++){
   const r=t-1-j,E=Math.floor((t-1+j)/2)+1;
   let P=Math.max(A[j].length,B[j].length,A[j+1].length,B[j+1].length);
   while(P<=r)P*=2;
   for(let s=0;s<E%(2*P);s++)
    forced^=source(j,p+s,h)&coeff((t-1-s)%P,r,L);
 }
 const a=delta(t,p+t);
 if((a^inherit)!==forced)throw Error([d,p,L,a,inherit,forced]);
 return [forced,a,inherit];
}
let out=[];
for(const L of [90,150]){
 let first=Array(16).fill(-1),patterns=[];
 for(let d=0;d<=D;d++){
  let w=[];for(let p=0;p<16;p++){
   const z=calc(d,p,L)[0];w.push(z);if(z&&first[p]<0)first[p]=d;
  }
  patterns.push(w.join(""));
 }
 out.push({L,first,patterns});
}
console.log(out);
```
