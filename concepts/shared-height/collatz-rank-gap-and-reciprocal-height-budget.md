# Collatz gap width and reciprocal height in the same cycle

**Exact necessary condition; no period is eliminated by this note.** Combine the [marked-chain width bound](https://github.com/eliottcassidy2000/math/blob/89bb1b598e59e5371f20614fb6ab222f2e5ee012/research/collatz-marked-gap-chain-exact-primitive-width.md) with an upper cap on the *same* minimum obtained by distinguishing heights above and below (2m).

Let a positive primitive cycle have least odd site m, k odd sites and h halvings. Let s count sites at or above 2m. Put D=h log 2−k log 3. The cycle product gives
```
0 < D = sum_x log(1 + 1/(3x)) < (2k−s)/(6m).
```
Indeed k−s terms have 1/x ≤ 1/m and the others have 1/x ≤ 1/(2m). More generally, if n_j counts odd sites in [2^j m,2^(j+1)m), then 3mD < sum_j n_j/2^j. This is a weighted occupancy ledger, not a claim that the occupancy can be inferred from total period.

Write C(t)=2(3^t−2^t), n=k−s−1, and p=min(n,3s+1). If n>0 let n=pq+r. The cited gap proof gives F=(p−r)C(q)+rC(q+1) < m. Thus 6DF < 2k−s. For monotone replay, F(n,p) is convex in n for fixed p, with F(0,p)=0: its increments repeat the nondecreasing marginal costs of C. Allowing extra chains never increases it. Hence F at s+1 is at most (n−1)/n times F at s; the cap 2k−s decreases by the smaller proportion 1/(2k−s). The test is monotone.

## Exact replay

Use the [447-row CSV at the pinned revision](https://github.com/anotb/collatz-density/blob/7c2ce7463fe6704c93c3d4f45f4f603062c4c1d4/cycles/lengths.csv). The least quota rises from 42,172,130,168,344 to **42,179,406,414,489**, an increase of 7,276,246,145. Every row strengthens. The first row still minimizes the quota. The CSV and its trajectory inputs are not independently proved here.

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
const C=q=>2n*(3n**q-2n**q);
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
   best[0]!==11115567857750527n||best[2]!==42179406414489n)throw Error('replay');
```

The logarithm enclosure sums the first 70 terms of 2 atanh(1/d): the per-summand rounding costs at most 70 scaled units and the geometric tail is at most 2/(141 d^139(d²−1)). D in the replay is a strict lower bound scaled by S; rejection is therefore safe.

The [shared-height atlas](README.md) asks for a single height across independently derived local constraints. Here the gap widths impose a lower bound, the same orbit's reciprocal heights impose an upper bound, and the lost coordinate of the unweighted test is the band's occupancy. Next: enforce compatible entry/exit counts and height occupancies jointly across several bands, rather than optimizing the two sides with different site allocations.
