# The one-cut Collatz population bound with low-run slack

Combine the [one-cut itinerary population proof](https://github.com/eliottcassidy2000/math/blob/77620f366456995418f293ae616bf219ba478200/research/collatz-one-cut-dyadic-itinerary-population-budget.md) with the [compulsory low-pair debit](https://github.com/eliottcassidy2000/abstract-structures/blob/be2b610c9598efaa5248a5801c997030f5e7f3f6/concepts/shared-height/collatz-return-run-slack-per-low-pair.md). The minimum forced outside population over the same [447 period rows](https://github.com/anotb/collatz-density/blob/7c2ce7463fe6704c93c3d4f45f4f603062c4c1d4/cycles/lengths.csv) is **118,703,911,697,255**, up from 117,642,787,291,118. This constrains candidate cycle shape only, using the stated trajectory inputs and m≥1000. No period has been eliminated.

Put D=h log 2−k log 3, let s count odd sites at or above 2m, and let e≤s be the number of exits from the lowest band. For each r≥0 the itinerary inequality k−s < (e+1)r+1+m/3^r yields (k−r−1−(r+1)s)3^(r+1) D < W, where W=3k/4−s/12+1/1000−max(0,2k−h−2s)/300 is the reciprocal-sum ceiling from the low-pair proof. If s≥s₀ then W≤W(s₀); substituting this constant and taking the maximum over r yields another valid lower quota. Strict inequality is enforced by floor plus one. The two bounds use the same actual orbit but do not assume any independence.

```js
// Pass the pinned CSV text as csv.
const S=10n**65n;
function logs(d){
  let lo=0n;
  for(let j=0n;j<70n;j++)lo+=2n*S/((2n*j+1n)*d**(2n*j+1n));
  const den=141n*d**139n*(d*d-1n);
  return [lo,lo+70n+(2n*S+den-1n)/den];
}
const [lo2]=logs(3n),[,hi3]=logs(2n);
let best=null,rows=0;
for(const row of csv.trim().split(/\r?\n/).slice(1)){
 const [N,k,h]=row.split(",").map(BigInt),D=h*lo2-k*hi3;
 if(D<=0n)throw Error('precision');
 function quota(A,B){
  let s=0n;
  for(let r=0n;r<90n;r++){
   const c=3n**(r+1n)*D*B,j=(k-r-1n)*c-A*S;
   if(j>=0n){const v=j/((r+1n)*c)+1n;if(v>s)s=v;}
  }return s;
 }
 let s=quota(k,1n);
 for(let i=0;i<40;i++){
  const b=2n*k-h-2n*s;
  const t=quota(9000n*k-1000n*s+12n-40n*(b>0n?b:0n),12000n);
  if(t===s)break;
  if(t<s || i===39)throw Error('iteration');
  s=t;
 }
 if(!best||s<best[1])best=[N,s];
 rows++;
}
if(rows!==447||best[0]!==11115567857750527n||best[1]!==118703911697255n)throw Error('replay');

```

Next test: replace the uniform e≤s and the full piece-width sum by exact itinerary interval occupancies coupled to the observed exit counts, preserving the cumulative height budget.
