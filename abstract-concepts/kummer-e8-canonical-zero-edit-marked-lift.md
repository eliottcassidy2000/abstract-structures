# The canonical zero-one E8 bank needs no edits for the marked exponent

[Littlewood's six-entry lift](https://github.com/eliottcassidy2000/math/blob/11fbf67da6ade54489af577efb5d4da37ccca4d9/research/gilbreath-e8-marked-readout-all-two-adic-depths.md) is sharp for the stronger requirement that *every primitive input* have weight at least 13 mod 4. For the original target, recovery of the **marked exponent only**, the very same canonical 28-row matrix works with **zero edits**, at exact distance 13 at every dyadic depth. This is a different integer matrix from [Riemann's signed-edge lift](https://github.com/eliottcassidy2000/math/blob/4fd1cfbd512dd2781648cf4161f3ead40404e6ea/research/riemann-kummer-e8-28-read-full-dyadic-lift.md).

Number the six nuisance bits by i. The nuisance part b of a row is a six-bit mask. Append the parity bit to b, retain extended weight 2 or 6, and set the marked coefficient to 1 for weight 2, 0 for weight 6. In particular masks {i}, {j}, {i,j} give three rows with integer linear forms x+u_i, x+u_j, x+u_i+u_j. The first two minus the third is **exactly x**, without dividing by 2.

## Finite audit and infinite lift

The 16,256 primitive inputs mod 4 have exactly 42 weight-below-13 cases. All have weight 12 and x=0. The nuisance vector is precisely one ±1 coordinate or a +1 and a −1 on two different coordinates. For each such case choose any two zero nuisance slots i,j. The displayed three rows lie among the 16 zero mod-4 reports. If the same input lifts to depth e and still has weight only 12, those three rows must all continue to vanish: the twelve already nonzero rows cannot disappear. Their integer identity forces x=0 at depth e. Thus a marked rival must acquire a thirteenth nonzero row. Divide a general rival first by its common 2-adic valuation. If only one digit remains, the [binary packet](https://github.com/eliottcassidy2000/math/blob/1ebd5c2532a7f281c089582f5ed6ef344299020b/research/riemann-kummer-two-extra-parity-e8-ceiling.md) has marked distance 13; otherwise apply the mod-4 check. Scaling a binary minimum to the top digit gives equality at every depth.

```js
const rows=[];
for(let b=0;b<64;b++){
  const u=Array.from({length:6},(_,i)=>b>>i&1);
  let w=u.reduce((a,c)=>a+c,0); w+=w%2;
  if(w===2||w===6) rows.push([+(w===2),...u]);
}
let count=0;
for(let n=0;n<4**7;n++){
  const x=Array.from({length:7},(_,i)=>n>>(2*i)&3);
  if(!x.some(y=>y%2))continue;
  const weight=rows.filter(r=>r.reduce((a,c,i)=>a+c*x[i],0)%4).length;
  if(weight>=13)continue;
  const z=x.slice(1).filter(Boolean).sort().join('');
  if(weight!==12||x[0]||!['1','3','13'].includes(z))throw Error(x);
  count++;
}
if(count!==42)throw Error(count);
```

On seven odd supported primes, the same Kummer realization as Littlewood’s works because no supported nontrivial quadratic discriminant divides a power of two. There is no claim of full nuisance recovery, fixed small auxiliary primes, or a statement about prime gaps.
