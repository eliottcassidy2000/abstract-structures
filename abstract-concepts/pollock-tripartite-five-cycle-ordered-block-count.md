# Count the majority banks that pass both the four- and five-slot sign tests

The [strong-component theorem](./pollock-tripartite-four-five-cycle-majority-structure.md) says that a complete tripartite orientation with no directed 4- or 5-cycle has only singleton strong components and cyclic triangle blow-ups. This turns the second cutoff into a labelled enumeration, refining the [four-cycle-only count](https://github.com/eliottcassidy2000/math/blob/8cc6ff3d1ff4cd72d92eb882dbb338057784bc6a/research/cauchy-pollock-cross-ferrers-majority-bank-exact-census.md) and complementing the [formal sign-balanced arity spectra](https://github.com/eliottcassidy2000/math/blob/4793284ff066dd74f906974a8aea00f18d01b1cf/research/heraclitus-pollock-balanced-arity-five-cycle-threshold.md).

Let x,y,z mark the three kinds of magnitude, and u mark each nontrivial cyclic component. The labelled exponential generating function is exactly
```
1 / (exp(−x)+exp(−y)+exp(−z) − 2
     − 2u(exp(x)−1)(exp(y)−1)(exp(z)−1)).
```
It counts preference graphs with named, fixed positive signs on their axes. If each nonzero magnitude's preferred sign can be chosen independently, multiply the coefficient for part sizes a,b,c by 2^(a+b+c).

## Why the ordered-block word is unique

In the strong-component condensation, two components are incomparable only if both are singletons of the same color. Any other pair has an edge between them, so its order cannot change. In a topological ordering merge each maximal consecutive run of same-color singletons into one **pure block**. Every other component is a **cyclic block**: nonempty in all three colors, with one of the two directed-triangle orientations. The resulting word is unique. A different topological ordering can be obtained by swaps of consecutive incomparable components; these are same-color singleton swaps inside a pure block and do not change its set. Conversely every such word, with adjacent pure blocks of the same color forbidden, constructs one orientation: between blocks orient all available edges forward; inside a cyclic block use its named cyclic order.

Write A=e^x−1,B=e^y−1,C=e^z−1 for pure blocks and D=2uABC for cyclic blocks. Let F be the series of all words. Words beginning with color A have series A(F−F_A), because they may be followed by anything except a word starting in color A. Thus F_A=FA/(1+A), likewise for B and C. Words beginning with a cyclic block have series DF. Solve
```
F = 1 + F[A/(1+A)+B/(1+B)+C/(1+C)+D].
```
This gives the formula. Setting u=0 counts acyclic preferences. The difference F(u=1)−F(u=0) counts precisely the graphs with at least one directed triangle but with no 4 or 5.

## Checks

| Part sizes | Avoid directed 4 and 5 |
|---|---:|
| (1,1,1) | 8 |
| (2,2,2) | 1,012 |
| (3,3,1) | 4,136 |
| (3,2,2) | 6,228 |
| (3,3,2) | 49,612 |
| (3,3,3) | 494,252 |
| (4,4,4) | 623,029,612 |

For (3,3,1), the [one-sentinel four-cycle count](https://github.com/eliottcassidy2000/math/blob/5da6241908ca5795fb7f358527710a06503867ad/research/hardy-pollock-singleton-third-factor-two-independent-ferrers-cuts.md) is 5,000, so exactly 864 of those have a five-cycle. The large entries can be computed directly without enumerating orientations:
```js
function count(a,b,c){
 const C=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;},M=new Map;
 const F=(a,b,c,last)=>{
  if(a+b+c===0)return 1n;const key=[a,b,c,last].join(",");if(M.has(key))return M.get(key);let s=0n;
  const N=[a,b,c];N.forEach((n,t)=>{if(t===last)return;for(let k=1;k<=n;k++){const y=N.slice();y[t]-=k;s+=C(n,k)*F(...y,t);}});
  for(let i=1;i<=a;i++)for(let j=1;j<=b;j++)for(let k=1;k<=c;k++)s+=2n*C(a,i)*C(b,j)*C(c,k)*F(a-i,b-j,c-k,3);
  M.set(key,s);return s;
 };return F(a,b,c,3).toString();
}
for(const a of [[1,1,1],[2,2,2],[3,3,1],[3,2,2],[3,3,2],[3,3,3],[4,4,4]])
 console.log(a,count(...a));
```

The integer sign-balanced slot counts of any bank in this class are empty if it is acyclic; otherwise they are exactly the positive multiples of 3, since each circulation is a sum of directed cycles and any directed triangle can be reused. The claim concerns the formal magnitude-balance model or genuine opposite-paired solutions, not all five-variable cubic identities over a finite field.
