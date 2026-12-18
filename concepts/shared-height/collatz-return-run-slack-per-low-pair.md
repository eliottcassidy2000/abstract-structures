# A slack debit for every compulsory low pair

For the [447 pinned periods](https://github.com/anotb/collatz-density/blob/7c2ce7463fe6704c93c3d4f45f4f603062c4c1d4/cycles/lengths.csv), the [low-run reciprocal bound](https://github.com/eliottcassidy2000/math/blob/6e810eacae2687cb22a9f8630183e685fc9b0bd3/research/heraclitus-collatz-110-return-runs-reciprocal-gap-budget.md) and the suffix-width replay together force **45,115,982,110,259** odd sites at or above twice the minimum, up from 45,113,648,486,133. This is a necessary shape restriction on the supplied periods, not a proof of convergence. We assume the stated trajectory and period inputs and m≥1000 as in the source.

In the notation of the low-run proof a low site has 3x+1<4m. Each low pair is (x,(3x+1)/2). Runs of r pairs have r=1,2,3 and a disjoint compulsory buffer z. Reuse the source's budget 3(2r+1)/4, including the 1/12 surcharge for a high buffer. There is slack at least r/300:
- For an in-band buffer the source's rational upper bounds are (5/3)(27000/31977)+3000/3999, (85/27)(243000/255681)+3000/3999, and 1085/243+3000/3999 for r=1,2,3. Subtracting each from 3(2r+1)/4 gives more than r/300 by cross multiplication.
- A high buffer follows the upper member of the final pair and requires one halving, so z=(9x+5)/4>9m/4. Its weight plus surcharge is at most 4/9+1/12, saving at least 1/18 over the original high-buffer allowance, already more than r/300.

There are at least B=max(0,2k−h−2s) low pairs. Indeed at least 2k−h sources use exactly one halving. At most s of those sources lie at or above 2m; at most another s exit the band (their images are distinct high sites). The rest are low by the definition of the cut. Therefore the W-sum in the source is bounded by 3k/4−s/12+1/1000−B/300. This expression is decreasing in s, including at B=0. Valid lower quotas can thus be substituted in the upper cap to get the next valid lower quotas. The original suffix-width input, real logarithm enclosure, and gap-chain count are unchanged.

```js
// Pass the pinned CSV text as csv.
const S=10n**65n;
function logs(d){
  let lo=0n;
  for(let j=0n;j<70n;j++)lo+=2n*S/((2n*j+1n)*d**(2n*j+1n));
  const den=141n*d**139n*(d*d-1n);
  return [lo,lo+70n+(2n*S+den-1n)/den];
}
const [lo2]=logs(3n),[,hi3]=logs(2n),F=[0n];
for(let l=1;l<=200;l++){
  const v=3n**BigInt(l-1);
  F.push(3n*F.at(-1)+2n*(1n<<BigInt(v.toString(2).length-1)));
}
let rows=0,best=null;
for(const row of csv.trim().split(/\r?\n/).slice(1)){
  const [N,k,h]=row.split(",").map(BigInt),D=h*lo2-k*hi3;
  if(D<=0n||3n*D*F[200]<=k*S)throw Error("precision or cutoff");
  function quota(A,B){
    let lo=0n,hi=k-1n;
    while(lo<hi){
      const s=(lo+hi)/2n,n=k-s-1n,p=n<3n*s+1n?n:3n*s+1n;
      const q=n/p,r=n%p;
      if(q>=200n){lo=s+1n;continue;}
      const w=(p-r)*F[Number(q)]+r*F[Number(q+1n)];
      if(3n*B*D*w<A*S)hi=s;else lo=s+1n;
    }
    return lo;
  }
  let floor=quota(k,1n);
  for(let i=0;i<5;i++){
    const B=2n*k-h-2n*floor;
    const next=quota(9000n*k-1000n*floor+12n-40n*(B>0n?B:0n),12000n);
    if(next===floor)break;
    if(next<floor||i===4)throw Error("unexpected fixed-point iteration");
    floor=next;
  }
  if(best===null||floor<best[1])best=[N,floor];
  rows++;
}
if(rows!==447||best[0]!==11115567857750527n||best[1]!==45115982110259n)throw Error('replay');
```

The shared-height lesson is that blockwise slack counts only after assigning disjoint orbit sites and proving that enough such blocks must occur. Merely knowing that the 110 word can occur gives no uniform rebate.
