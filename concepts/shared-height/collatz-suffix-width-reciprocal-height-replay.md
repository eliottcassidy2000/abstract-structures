# Suffix-halving width with reciprocal-height accounting

The [reciprocal-height lemma](collatz-rank-gap-and-reciprocal-height-budget.md) also applies to the independently stronger [suffix-halving chain cost](https://github.com/eliottcassidy2000/math/blob/430495ad8ca436658b8875565a913f5556ce807f/research/hardy-collatz-dyadic-gap-suffix-halving-budget.md). Substitute A(0)=0 and A(j+1)=3A(j)+2·2^floor(log₂(3^j)) for the earlier primitive-width cost. The suffix argument supplies precisely this lower bound because the same endpoints stay in [m,2m). A has increasing first differences, so the same monotone quota proof applies unchanged.

On the [pinned 447-row list](https://github.com/anotb/collatz-density/blob/7c2ce7463fe6704c93c3d4f45f4f603062c4c1d4/cycles/lengths.csv), the minimum rises from 44,667,953,371,663 to **44,677,182,487,845** odd sites at or above twice the minimum, and each row improves. This is a shape constraint on the supplied candidates. It is not a new independent audit of the list, trajectory inputs, or the unlisted tail.

```js
// Paste the pinned CSV into the string variable csv.
const S=10n**65n;
function enclosure(d) {
  let a=0n;
  for(let j=0n;j<70n;j++) a+=2n*S/((2n*j+1n)*d**(2n*j+1n));
  const b=141n*d**139n*(d*d-1n);
  return [a,a+70n+(2n*S+b-1n)/b];
}
const [L]=enclosure(3n),[,U]=enclosure(2n);
const A=[0n];
for(let j=0n;j<201n;j++){
  const pow=3n**j, two=1n<<BigInt(pow.toString(2).length-1);
  A.push(3n*A.at(-1)+2n*two);
}
const C=q=>A[Number(q)];
const results=csv.trim().split(/\r?\n/).slice(1).map(row=>{
  const [N,k,h]=row.split(',').map(BigInt), D=h*L-k*U;
  if(D<=0n || 6n*D*C(200n)<2n*k*S) throw Error('precision');
  function quota(marked) {
    function ok(s) {
      const n=k-s-1n;
      if(!n)return true;
      const B=3n*s+1n,p=n<B?n:B,q=n/p,r=n%p;
      if(q>=200n)return false;
      return 6n*D*((p-r)*C(q)+r*C(q+1n))<(2n*k-(marked?s:0n))*S;
    }
    let l=0n,u=k-1n;
    while(l<u){const s=(l+u)>>1n;if(ok(s))u=s;else l=s+1n;}
    if(!ok(l)||(l>0n&&ok(l-1n))) throw Error('boundary');
    return l;
  }
  return [N,quota(false),quota(true)];
});
const best=results.reduce((a,b)=>a[2]<b[2]?a:b);
if(results.length!==447||results.some(x=>x[2]<=x[1])||
   best[0]!==11115567857750527n||best[2]!==44677182487845n)throw Error('replay');
```
