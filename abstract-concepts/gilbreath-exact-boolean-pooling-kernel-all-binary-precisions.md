# The entire Boolean overlap kernel at every binary precision

The [all-precision optimum](https://github.com/eliottcassidy2000/math/blob/51eb262e133915921490a2f04a63510accb98171/research/gilbreath-full-width-all-binary-precision-pooling.md) tells how many interval pools are needed. The [mod-32 classification](https://github.com/eliottcassidy2000/abstract-structures/blob/3ff26c7ab4497534611b4d0acee9268a66be9aae/abstract-concepts/gilbreath-mod-thirty-two-exact-boolean-kernel.md) identifies every balanced indicator at one precision. The same weighted reduction that prices the optimum gives the **entire Boolean kernel at every binary precision**.

Let the overlap registers be read modulo 2^r, r≥2 (apex modulus 2^(r+1)). On charge row n let P be the least dyadic power ≥n; assume the width supplies every rotation on that period, as in the full-width model. For n≥2 take q to be the largest dyadic period at most P that is either 2 or satisfies n>rq/2. Then every balanced indicator repeats with period dividing q. At q=2 all binary words are allowed. At q≥4 put
```
a = min(q, n−(r−1)q/2).
```
The allowed q-cycle words are **exactly** the kernel of (1+E)^a over F₂, with E the cyclic shift. Its dimension is a. In particular q is attained as an exact period; there are 2^a−2^(q/2) indicators of exact period q, and every word of any shorter dyadic period is allowed. At n=1 the indicator must be constant. Thus this is not just a partition optimum or a primitive-root veto.

## Proof

The mod-two prefix recurrence extends the indicator on the original P-cycle. For a dyadic working period Q≥4 put D=Q/2 and y=1+X. In Z[X]/(X^Q−1), write normal forms in y of degree below Q. Give c y^j weight D·v₂(c)+j. The only weight-Q term in the reduction of y^Q is an odd multiple of 2y^D: the binomial coefficient at j=D has valuation one, and every other j gives larger weight. There is no constant term. Thus in reducing y^n the only path with unchanged weight lands, for n≥Q, in the unique degree j in [D,Q−1] congruent to n modulo D. Higher-weight terms cannot cancel that leading coefficient.

Apply this to G_n=(1−X)(1+X)^(n−1)=2y^(n−1)−y^n. The first term has strictly higher weight. For rD≤n<(r+1)D, all coefficients are divisible by 2^(r−1); after dividing by that, the smallest nonzero y exponent modulo two is exactly n−(r−1)D. Hence G_n / 2^(r−1) is that power of y times a unit in F₂[y]/y^Q. At n=(r+1)D the whole coefficient vector vanishes mod 2^r, and later rows preserve vanishing.

At the endpoint n=rD this says any balanced word on a Q-cycle satisfies y^D V=0 over F₂, i.e. it is antipodally equal. At any earlier n it must also satisfy the endpoint equation, since G_(rD)=y^(rD−n)G_n. Thus Q halves whenever n≤rQ/2. Repeat down from P to q. On q itself the normalized equation above gives the stated full classification. The period-two pattern is unconstrained for n≥2 because G₂=1−X²; period one is unconstrained even at n=1.

This counts synthetic Boolean overlap components in the independent-register model and does not settle the actual prime wall.

## Exhaustive small-cycle replay

This compares the classification against direct cyclic convolution for 6,304,176 indicators, covering working P=2,4,8,16 and all r=2,…,7.
```js
let count=0;
for(const P of [2,4,8,16])for(let r=2;r<=7;r++){
 const m=1<<r;
 for(let n=1;n<=P;n++){
  let G=Array(P).fill(0);G[0]=1;G[1]=m-1;
  for(let j=1;j<n;j++)G=G.map((x,i)=>(x+G[(i+P-1)%P])%m);
  let q=n===1?1:2;while(2*q<=P&&n>r*q)q*=2;
  const a=q<=2?0:Math.max(0,Math.min(q,n-(r-1)*q/2));
  for(let f=0;f<(1<<P);f++){
   const b=Array.from({length:P},(_,i)=>(f>>i)&1);
   const got=G.every((_,i)=>G.reduce((s,x,j)=>s+x*b[(i+P-j)%P],0)%m===0);
   let expected=b.every((x,i)=>x===b[i%q]);
   if(expected&&a<q&&q>=4){let v=b.slice(0,q);for(let k=0;k<a;k++)v=v.map((x,i)=>x^v[(i+q-1)%q]);expected=v.every(x=>!x);}
   if(got!==expected)throw Error([P,r,n,f,q,a]);
   count++;
  }
 }
}
if(count!==6304176)throw Error(count);

```
